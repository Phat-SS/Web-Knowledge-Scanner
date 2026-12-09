import { atomic } from "../dist/files.js";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { loadConfig, scopeOf } from "../dist/config.js";
import { openBrowser } from "../dist/browser.js";
import { visitProtected, checkPage } from "../dist/auth.js";
import { capture, ready } from "../dist/capture.js";
import { current, buildBundle, publish } from "../dist/knowledge.js";
import { journal } from "../dist/journal.js";
import { newRun } from "../dist/run.js";
import { routeUrl } from "../dist/policy.js";
import { configureCrmApi, allowCrmRead, apiOrigin } from "./crm-api.mjs";

const settings = await loadConfig("config/scanner.local.yaml");
const config = settings.config;
if (
  config.application.environment !== "CRM-Dev" ||
  config.application.accountAlias !== "adelaide-mini-garage-pilot" ||
  config.auth.loginUrl !== "https://crm.siliconstack.com.au/auth/login"
)
  throw Error("Unexpected CRM scope");
const origin = new URL(config.auth.loginUrl).origin;
const roots = {
  "/settings/global-settings/survey-questions": {
    api: "/marketing/surveys/",
    children: [],
    lookups: [
      "/marketing/common/survey-question-types",
      "/marketing/common/templates/surveys",
    ],
  },
  "/automations/touchpoints": {
    api: "/marketing/triggers/",
    children: ["/executing-statuses", "/workflows"],
    lookups: [
      "/marketing/trigger-categories",
      "/marketing/common/trigger-departments",
      "/marketing/common/amenity-categories",
      "/marketing/common/touchpoint-frequencies",
      "/marketing/common/cg-categories",
      "/marketing/common/trigger/teleservice-settings",
      "/marketing/common/parts-family-codes",
      "/marketing/common/users-edit-approval-queue",
      "/sms/settings/brand-name",
    ],
  },
};
const representatives = new Map();
const history = new DatabaseSync(
  path.join(settings.privateRoot, "journal.sqlite"),
  { readOnly: true },
);
try {
  for (const { data } of history
    .prepare("SELECT data FROM runs ORDER BY rowid DESC")
    .iterate()) {
    const record = JSON.parse(data);
    for (const state of record.progress.captures)
      for (const link of state.links) {
        if (!routeUrl(config, link)) continue;
        const url = new URL(link);
        const root = url.pathname.slice(0, url.pathname.lastIndexOf("/"));
        const id = url.pathname.slice(root.length + 1);
        if (
          url.origin !== origin ||
          url.search ||
          url.hash ||
          !Object.hasOwn(roots, root) ||
          !/^(?:\d+|[a-f0-9]{8}-[a-f0-9-]{27})$/i.test(id) ||
          representatives.has(root)
        )
          continue;
        representatives.set(root, { link, id });
      }
    if (representatives.size === Object.keys(roots).length) break;
  }
} finally {
  history.close();
}
if (representatives.size !== Object.keys(roots).length)
  throw Error("Missing an observed representative");
config.browser.headless = true;
config.discovery.exploreActions = false;
config.discovery.followDiscoveredRoutes = false;
configureCrmApi(config);
settings.allowApiRead = allowCrmRead;
for (const [root, { id }] of representatives) {
  config.application.routeTemplates.push(root + "/:recordId");
  const { api, children, lookups } = roots[root];
  for (const path of [
    api + id,
    ...children.map((suffix) => api + id + suffix),
    ...lookups,
  ])
    config.security.allowedReadRequests.push({
      origin: apiOrigin,
      method: "GET",
      path,
    });
}
const browser = await openBrowser(settings, "reuse");
try {
  const record = newRun(
    settings,
    [...representatives.values()].map((x) => x.link),
    true,
  );
  for (const [root, { link, id }] of representatives) {
    const page = await browser.ctx.newPage();
    try {
      const loaded = page
        .waitForResponse(
          (res) => {
            const url = new URL(res.url());
            return (
              url.origin === apiOrigin &&
              url.pathname === roots[root].api + id &&
              res.request().method() === "GET" &&
              res.ok()
            );
          },
          { timeout: 30000 },
        )
        .then(
          () => true,
          () => false,
        );
      await visitProtected(page, settings, link);
      if (!(await loaded)) throw Error("Record read incomplete: " + root);
      let readinessLimited = false;
      try {
        await ready(page, config);
      } catch (error) {
        if (error.name !== "TimeoutError") throw error;
        // Global background spinners can persist after the record API responds.
        await page.waitForFunction(
          () =>
            [
              ...document.querySelectorAll(
                "main, .ant-layout-content, [role=main]",
              ),
            ].some((root) =>
              [
                ...root.querySelectorAll(
                  "form,input:not([type=hidden]),textarea,[role=tab],.ant-form-item,table",
                ),
              ].some((node) => node.getClientRects().length),
            ),
          undefined,
          { timeout: config.browser.timeoutMs },
        );
        readinessLimited = true;
      }
      await checkPage(page, settings);
      const state = await capture(page, config);
      await checkPage(page, settings);
      if (
        new URL(page.url()).pathname !== new URL(link).pathname ||
        new URL(state.url).pathname !== root + "/:recordId"
      )
        throw Error("Record view changed");
      if (readinessLimited) state.issues.push("readiness_timeout");
      if (readinessLimited || browser.issues.size)
        state.state.coverage = "partial";
      record.progress.done.push(link);
      record.progress.captures.push(state);
      record.progress.issues.push(...state.issues, ...browser.issues);
      console.log(
        root,
        "record loaded;",
        state.state.elements.length,
        "elements",
      );
    } finally {
      await page.close();
    }
  }
  record.progress.queue = [];
  record.progress.issues = [...new Set(record.progress.issues)];
  const previous = await current(settings);
  if (
    !previous ||
    JSON.stringify(previous.index.scope) !== JSON.stringify(scopeOf(config))
  )
    throw Error("Missing pilot baseline");
  const bundle = buildBundle(
    settings,
    record.runId,
    record.progress,
    record.graph,
    previous,
  );
  record.directory = await publish(settings, bundle);
  record.status = bundle.report.status;
  const db = await journal(settings.privateRoot);
  try {
    db.save(record);
  } finally {
    db.close();
  }
  const visits = record.progress.captures.map((state) => {
    const url = new URL(state.url);
    const requested = url.pathname.replace(":recordId", "{id}");
    if (
      !Object.keys(roots).some((root) => requested === root + "/{id}") ||
      !["", "?tab=Settings"].includes(url.search)
    )
      throw Error("Unreviewed public route");
    return {
      requested,
      resolved: requested + url.search,
      stateId: state.state.stateId,
    };
  });
  await atomic(
    "knowledge/siliconstack-dev-adelaide/published/atlas",
    "record-visits.json",
    JSON.stringify({ runId: record.runId, visits }, null, 2) + "\n",
  );
  console.log("Published masked record states", record.runId);
} finally {
  await browser.close();
}
