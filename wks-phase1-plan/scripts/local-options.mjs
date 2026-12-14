import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createHmac, randomBytes } from "node:crypto";
const dir = path.join(
  process.env.LOCALAPPDATA || os.homedir(),
  "Web-Knowledge-Scanner",
  "local-keys",
);
const file = path.join(dir, "adelaide-super-admin-v1.key");
let secret;
function load(create) {
  if (!secret) {
    if (create && !fs.existsSync(file)) {
      fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
      fs.writeFileSync(file, randomBytes(32), { flag: "wx", mode: 0o600 });
    }
    secret = fs.readFileSync(file);
    if (secret.length !== 32) throw Error("Invalid local key");
  }
  return secret;
}
function digest(key, scope, label) {
  return createHmac("sha256", key)
    .update(JSON.stringify([scope, label.trim()]))
    .digest("hex")
    .slice(0, 32);
}
export function indexLabels(scope, values, availability) {
  const key = load(true);
  return {
    scope,
    keyId: digest(key, "", "version"),
    refs: values.map(({ value, ambiguous }, i) => ({
      ref: digest(key, scope, value),
      ambiguous: ambiguous || undefined,
      enabled: availability[i] === "1",
    })),
  };
}
export function fixtureRef(index, label) {
  const key = load(false);
  if (index.keyId !== digest(key, "", "version"))
    throw Error("Local key mismatch");
  const ref = digest(key, index.scope, label);
  return index.refs.find((x) => x.ref === ref);
}

// Returns only a DOM handle. Never export real label text or a selector containing it.
export async function resolveLocalOption(page, gate, control, ref) {
  if (
    !control.local ||
    (control.duplicate && !control.local.refs.some((o) => o.ambiguous)) ||
    !control.reachedEnd ||
    control.loading ||
    control.stalled
  )
    throw Error("Incomplete option set");
  const { local } = control,
    key = load(false);
  if (
    local.keyId !== digest(key, "", "version") ||
    !local.refs.some((o) => o.ref === ref && o.enabled && !o.ambiguous)
  )
    throw Error("Unavailable option");
  const panel = page.locator(".ant-select-dropdown:visible");
  await gate();
  if ((await panel.count()) !== 1) throw Error("Ambiguous popup");
  const root = await panel.elementHandle();
  const assertPanel = async () => {
    await gate();
    if (
      (await panel.count()) !== 1 ||
      !(await panel.evaluate((e, h) => e === h, root))
    )
      throw Error("Popup changed");
  };
  const { options } = await import("./follow-options.mjs");
  const fresh = await options(
    page,
    assertPanel,
    control.field || "",
    [],
    local.scope,
  );
  if (
    !fresh.reachedEnd ||
    fresh.loading ||
    fresh.stalled ||
    !fresh.local?.refs.some((o) => o.ref === ref && o.enabled && !o.ambiguous)
  )
    throw Error("Option no longer unique and enabled");
  const scroll = async (reset) => {
    await assertPanel();
    return root.evaluate(async (el, reset) => {
      const v =
        el.querySelector(
          ".rc-virtual-list-holder,.rc-virtual-list-holder-inner",
        ) || el;
      const old = v.scrollTop;
      v.scrollTop = reset
        ? 0
        : old + Math.max(1, Math.floor(v.clientHeight * 0.75));
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      return v.scrollTop !== old;
    }, reset);
  };
  await scroll(true);
  for (let i = 0; i < 500; i++) {
    await assertPanel();
    const visible = panel.locator(".ant-select-item-option:visible");
    const names = await visible.evaluateAll((nodes) =>
      nodes.map(
        (el) =>
          el
            .querySelector(".ant-select-item-option-content")
            ?.textContent.trim() || el.textContent.trim(),
      ),
    );
    const matches = names.filter(
      (value) => digest(key, local.scope, value) === ref,
    );
    if (matches.length) {
      if (matches.length !== 1) throw Error("Ambiguous option");
      const [value] = matches;
      await assertPanel();
      try {
        const exact = visible.filter({
          has: page.getByText(value, { exact: true }),
        });
        if ((await exact.count()) !== 1) throw Error("Ambiguous");
        const h = await exact.elementHandle({ timeout: 1800 });
        const valid = await exact.evaluate(
          (el, args) =>
            el === args.node &&
            !el.matches(
              ".ant-select-item-option-disabled,[aria-disabled=true]",
            ) &&
            (el
              .querySelector(".ant-select-item-option-content")
              ?.textContent.trim() || el.textContent.trim()) === args.value,
          { node: h, value },
        );
        if (!valid) throw Error("Identity mismatch");
        await assertPanel();
        return h;
      } catch {
        throw Error("Option changed");
      }
    }
    if (!(await scroll(false))) break;
  }
  throw Error("Option not observed");
}
