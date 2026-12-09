import { DatabaseSync } from "node:sqlite";
import { chmod, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { safePath } from "./files.js";
import { fail } from "./errors.js";
export async function privateDir(dir: string) {
  await safePath(dir, "owner.sqlite");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  if (process.platform === "win32") {
    const sid = execFileSync("whoami.exe", ["/user", "/fo", "csv", "/nh"], {
      encoding: "utf8",
      windowsHide: true,
    }).match(/S-1-[\d-]+/i)?.[0];
    if (!sid) fail("POLICY_DENIED");
    execFileSync(
      "icacls.exe",
      [dir, "/inheritance:r", "/grant:r", "*" + sid + ":(OI)(CI)F"],
      { stdio: "ignore", windowsHide: true },
    );
  } else await chmod(dir, 0o700);
}
export async function lock(dir: string) {
  await privateDir(dir);
  const db = new DatabaseSync(await safePath(dir, "owner.sqlite"));
  try {
    db.exec("BEGIN EXCLUSIVE");
  } catch (e) {
    db.close();
    if ((e as { errcode: number }).errcode === 5) fail("WKS_PROFILE_BUSY");
    throw e;
  }
  return () => db.close();
}
