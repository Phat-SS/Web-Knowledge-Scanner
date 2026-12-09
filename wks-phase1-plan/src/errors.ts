export type Code =
  | "INVALID_CONFIG"
  | "INVALID_KNOWLEDGE"
  | "AUTH_REQUIRED"
  | "AUTH_TIMEOUT"
  | "AUTH_INTERACTIVE_REQUIRED"
  | "ACCESS_DENIED"
  | "POLICY_DENIED"
  | "WKS_PROFILE_BUSY"
  | "LIMIT"
  | "CANCELLED"
  | "RUNTIME_ERROR";
export class ScannerError extends Error {
  constructor(readonly code: Code) {
    super(code);
  }
}
export function fail(code: Code): never {
  throw new ScannerError(code);
}
export function codeOf(error: unknown): Code {
  return error instanceof ScannerError ? error.code : "RUNTIME_ERROR";
}
