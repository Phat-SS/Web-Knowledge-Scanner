import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { ScannerService } from "./service.js";
import { findElements } from "./knowledge.js";
import { codeOf } from "./errors.js";
const id = z
    .string()
    .min(1)
    .max(160)
    .regex(/^[\w.-]+$/),
  limit = z.number().int().min(1).max(50).optional();
async function result(fn: () => unknown) {
  try {
    return {
      content: [{ type: "text" as const, text: JSON.stringify(await fn()) }],
    };
  } catch (e) {
    return {
      isError: true,
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ status: "failed", code: codeOf(e) }),
        },
      ],
    };
  }
}
export async function stdio(s: ScannerService) {
  const server = new McpServer({ name: "wks", version: "1.0.0" });
  let challenge: { id: string; status: string; code?: string } | undefined;
  server.tool(
    "wks_auth_begin",
    { mode: z.enum(["manual", "auto"]) },
    ({ mode }) =>
      result(() => {
        if (challenge?.status === "pending")
          return { challengeId: challenge.id, status: "pending" };
        const task = { id: randomUUID(), status: "pending" };
        challenge = task;
        void s.login({ mode }).then((r) => Object.assign(task, r));
        return { challengeId: task.id, status: task.status };
      }),
  );
  server.tool(
    "wks_auth_status",
    { challengeId: id.optional() },
    ({ challengeId }) =>
      result(async () =>
        challengeId
          ? challenge?.id === challengeId
            ? { status: challenge.status, code: challenge.code }
            : { status: "missing" }
          : s.verifyAuth(),
      ),
  );
  server.tool(
    "wks_scan_start",
    {
      seedUrls: z.array(z.string().url()).max(100).optional(),
      incremental: z.boolean().optional(),
    },
    (input) => result(() => s.startScan(input)),
  );
  server.tool("wks_scan_status", { runId: id }, ({ runId }) =>
    result(() => s.status(runId)),
  );
  server.tool("wks_scan_resume", { runId: id }, ({ runId }) =>
    result(() => s.resume(runId)),
  );
  server.tool("wks_scan_cancel", { runId: id }, ({ runId }) =>
    result(() => s.cancel(runId)),
  );
  server.tool("wks_get_report", { runId: id }, ({ runId }) =>
    result(() => s.report(runId)),
  );
  server.tool(
    "wks_search_knowledge",
    {
      name: z.string().max(180),
      pageId: id.optional(),
      stateId: id.optional(),
      limit,
    },
    (q) =>
      result(async () => {
        const all = findElements(await s.knowledge(), { ...q, limit: 50 });
        return {
          status:
            all.length > 1 ? "ambiguous" : all.length ? "found" : "missing",
          matches: all.slice(0, q.limit ?? 50).map((e) => ({
            elementId: e.elementId,
            name: e.semanticName,
            preferredLocatorId: e.preferredLocatorId,
          })),
        };
      }),
  );
  server.tool(
    "wks_get_state",
    { stateId: id, offset: z.number().int().nonnegative().optional(), limit },
    (q) =>
      result(async () => {
        const state = (await s.knowledge()).states.find(
          (x) => x.stateId === q.stateId,
        );
        if (!state) return { status: "missing" };
        const offset = q.offset ?? 0;
        return {
          ...state,
          elements: state.elements.slice(offset, offset + (q.limit ?? 50)),
          total: state.elements.length,
        };
      }),
  );
  server.tool("wks_get_element", { elementId: id }, ({ elementId }) =>
    result(
      async () =>
        (await s.knowledge()).states
          .flatMap((x) => x.elements)
          .find((e) => e.elementId === elementId) ?? { status: "missing" },
    ),
  );
  server.tool("wks_get_transitions", { stateId: id }, ({ stateId }) =>
    result(async () =>
      (await s.knowledge()).transitions.edges.filter(
        (e) => e.fromStateId === stateId,
      ),
    ),
  );
  server.tool("wks_validate", {}, () =>
    result(async () => {
      const b = await s.knowledge();
      return { status: "valid", runId: b.index.runId };
    }),
  );
  const transport = new StdioServerTransport();
  server.server.onclose = () => {
    void s.close();
  };
  await server.connect(transport);
}
