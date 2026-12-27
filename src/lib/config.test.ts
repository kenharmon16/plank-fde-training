import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

// config.ts reads the environment when it is first imported, so each test sets
// the variables and then imports a fresh copy.
beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("environment values", () => {
  test("exposes the Vercel environment and commit SHA", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0123456789abcdef");

    const config = await import("./config");

    expect(config.VERCEL_ENV).toBe("preview");
    expect(config.VERCEL_GIT_COMMIT_SHA).toBe("0123456789abcdef");
  });

  test("are undefined when the variables are not set", async () => {
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

    const config = await import("./config");

    expect(config.VERCEL_ENV).toBeUndefined();
    expect(config.VERCEL_GIT_COMMIT_SHA).toBeUndefined();
  });
});

describe("getShortCommitSha", () => {
  test.each([
    ["shortens a full SHA to 7 characters", "0123456789abcdef", "0123456"],
    ["keeps a SHA that is already short", "01234", "01234"],
    ["returns undefined when the SHA is not set", undefined, undefined],
  ])("%s", async (_name, sha, expected) => {
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", sha);

    const { getShortCommitSha } = await import("./config");

    expect(getShortCommitSha()).toBe(expected);
  });
});

describe("getSiteUrl", () => {
  test.each([
    [
      "uses the production domain over HTTPS",
      "acme.test",
      "https://acme.test/",
    ],
    ["falls back to localhost", undefined, "http://localhost:3000/"],
  ])("%s", async (_name, domain, expected) => {
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", domain);

    const { getSiteUrl } = await import("./config");

    expect(getSiteUrl().href).toBe(expected);
  });
});
