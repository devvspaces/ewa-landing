/** `?email_verification=success|failed`, set by the backend's verify-email redirect. */
export type EmailVerification = "success" | "failed" | undefined;

export function parseEmailVerification(search: Record<string, unknown>): {
  email_verification?: "success" | "failed";
} {
  const v = search.email_verification;
  return v === "success" || v === "failed" ? { email_verification: v } : {};
}
