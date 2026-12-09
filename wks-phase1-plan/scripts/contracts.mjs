import { compile } from "json-schema-to-typescript";
import { mkdir, readFile, writeFile } from "node:fs/promises";
await mkdir("src/generated", { recursive: true });
for (const name of ["config", "knowledge"]) {
  // The generator drops sibling properties around conditional allOf. Ajv enforces
  // those runtime refinements against the original, unmodified JSON documents.
  const schema = JSON.parse(
    await readFile("schemas/" + name + ".schema.json", "utf8"),
    (key, value) => (key === "allOf" ? undefined : value),
  );
  const source = await compile(schema, name, {
    additionalProperties: false,
    unreachableDefinitions: false,
  });
  await writeFile("src/generated/" + name + ".ts", source);
}
