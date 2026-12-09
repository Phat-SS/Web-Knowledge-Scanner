import { loadConfig } from "../dist/config.js";
import { ScannerService } from "../dist/service.js";
import { allowCrmRead, configureCrmApi } from "./crm-api.mjs";

const settings = await loadConfig(process.argv[2] ?? "config/scanner.local.yaml");
const { application, auth } = settings.config;
if (
  application.accountAlias !== "adelaide-mini-garage-pilot" ||
  new URL(auth.checkUrl).origin !== "https://crm.siliconstack.com.au"
) throw Error("Expected the Adelaide CRM configuration");

configureCrmApi(settings.config);
settings.allowApiRead = allowCrmRead;
const service = new ScannerService(settings);
const { runId } = await service.startScan();
const cancel = () => { void service.cancel(runId); };
process.once("SIGINT", cancel);
try {
  const result = await service.waitForRun(runId);
  console.log(JSON.stringify(result));
  process.exitCode = result.code ? 1 : result.status === "partial" ? 4 : 0;
} finally {
  process.off("SIGINT", cancel);
  await service.close();
}
