import { afterEach, beforeEach, expect, test, vi } from "vitest";

// The commit SHA is read when the config module is first imported, so each test
// sets it and then imports a fresh copy of the route.
beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

async function getHealth() {
  const { GET } = await import("./route");
  return GET(new Request("http://localhost/api/health"));
}

test("reports OK as JSON with the short commit SHA", async () => {
  vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0123456789abcdef");

  const response = await getHealth();

  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/json");
  expect(await response.json()).toEqual({ status: "OK", commit: "0123456" });
});

test("still reports OK, without a commit, when the SHA is not set", async () => {
  vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

  const response = await getHealth();

  expect(response.status).toBe(200);
  expect(await response.json()).toStrictEqual({ status: "OK" });
});
