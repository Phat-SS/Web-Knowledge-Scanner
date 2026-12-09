import { lstat, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fail } from "./errors.js";
export const missing = (e: unknown) =>
  (e as NodeJS.ErrnoException)?.code === "ENOENT";
export async function safePath(root: string, relative: string) {
  if (
    path.isAbsolute(relative) ||
    !relative ||
    relative
      .split(/[\\\\/]/)
      .some(
        (s) =>
          !s ||
          s === "." ||
          s === ".." ||
          /[:<>|"*?\x00-\x1f]|[. ]$/.test(s) ||
          /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s),
      )
  )
    fail("POLICY_DENIED");
  const base = path.resolve(root);
  const target = path.resolve(base, relative);
  let part = path.parse(target).root;
  for (const segment of target.slice(part.length).split(path.sep)) {
    part = path.join(part, segment);
    try {
      if ((await lstat(part)).isSymbolicLink()) fail("POLICY_DENIED");
    } catch (e) {
      if (!missing(e)) throw e;
    }
  }
  return target;
}
export async function atomic(root: string, name: string, data: string) {
  const file = await safePath(root, name);
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  const tmp = await safePath(root, name + "." + randomUUID() + ".tmp");
  await writeFile(tmp, data, { flag: "wx", mode: 0o600 });
  await rename(tmp, file);
}
export async function limitedRead(file: string) {
  const stat = await lstat(file);
  if (!stat.isFile() || stat.size > 8 * 1024 * 1024) fail("INVALID_KNOWLEDGE");
  return readFile(file, "utf8");
}
