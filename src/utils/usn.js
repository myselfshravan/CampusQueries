// Campus accounts use the student's USN as the email local-part
// (e.g. 1ms21cs001@college.edu -> 1ms21cs001). Derive it for form defaults.
export const DEFAULT_USN_PREFIX = "1MS";

export function usnFromEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) {
    return DEFAULT_USN_PREFIX;
  }
  const local = email.slice(0, email.indexOf("@")).trim();
  return local || DEFAULT_USN_PREFIX;
}
