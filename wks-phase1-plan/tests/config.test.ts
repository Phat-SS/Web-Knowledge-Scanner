import { expect, test } from "vitest";
import { loadConfig, parseYaml, knowledgeSchema } from "../src/config.js";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
test("supplied config and each public example satisfy the shipped schemas", async () => {
  expect(
    (await loadConfig("config/scanner.example.yaml")).config.application.id,
  ).toBe("demo-crm");
  const base = "examples/knowledge";
  for (const f of await readdir(base, { recursive: true }))
    if (f.endsWith(".yaml"))
      expect(
        knowledgeSchema(parseYaml(await readFile(path.join(base, f), "utf8"))),
      ).toBe(true);
});
test.each(["a: !js abc", "a: &val data\nb: *val", "a: 1\na: 2"])(
  "reject unsafe YAML",
  (s) => expect(() => parseYaml(s)).toThrow(),
);
