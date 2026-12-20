import { usnFromEmail, DEFAULT_USN_PREFIX } from "./usn";

describe("usnFromEmail", () => {
  it("extracts the USN from a campus email", () => {
    expect(usnFromEmail("1ms21cs001@college.edu")).toBe("1ms21cs001");
  });

  it("falls back to the college prefix when there is no email", () => {
    expect(usnFromEmail(null)).toBe(DEFAULT_USN_PREFIX);
    expect(usnFromEmail(undefined)).toBe(DEFAULT_USN_PREFIX);
  });

  it("falls back when the email is malformed or has an empty local-part", () => {
    expect(usnFromEmail("not-an-email")).toBe(DEFAULT_USN_PREFIX);
    expect(usnFromEmail("@college.edu")).toBe(DEFAULT_USN_PREFIX);
  });
});
