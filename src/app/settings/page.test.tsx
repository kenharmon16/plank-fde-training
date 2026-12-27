import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

// The environment is read when the config module is first imported, so each
// test sets it and then imports a fresh copy of the page.
beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

async function renderPage() {
  const { default: SettingsPage } = await import("./page");
  render(<SettingsPage />);
}

/** The value shown beside a label in the details list. */
function valueFor(label: string) {
  return screen.getByText(label, { selector: "dt" }).nextElementSibling
    ?.textContent;
}

test("shows the Vercel environment and short commit", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0123456789abcdef");

  await renderPage();

  expect(screen.getByRole("heading", { name: "Settings" })).toBeDefined();
  expect(valueFor("Environment")).toBe("Preview");
  expect(valueFor("Commit")).toBe("0123456");
});

test("shows Local and no commit when neither variable is set", async () => {
  vi.stubEnv("VERCEL_ENV", undefined);
  vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

  await renderPage();

  expect(valueFor("Environment")).toBe("Local");
  expect(valueFor("Commit")).toBe("Unavailable");
});

test("has a title and asks search engines not to index the page", async () => {
  const { metadata } = await import("./page");

  expect(metadata.title).toBe("Settings");
  expect(metadata.robots).toEqual({ index: false });
});
