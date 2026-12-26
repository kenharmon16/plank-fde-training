import { afterEach, beforeEach, expect, test, vi } from "vitest";

// VERCEL_ENV is read when the config module is first imported, so each test
// sets it and then imports a fresh copy.
beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

test.each([
  ["production", "production"],
  ["preview", "preview"],
  ["development", "development"],
  [undefined, "local"],
  ["something-else", "local"],
])("reads VERCEL_ENV %s as %s", async (value, expected) => {
  vi.stubEnv("VERCEL_ENV", value);

  const { getEnvironment } = await import("./environment");

  expect(getEnvironment()).toBe(expected);
});
