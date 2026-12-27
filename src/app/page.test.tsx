import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import Home, { metadata } from "./page";

afterEach(cleanup);

test("introduces WorkBot under a header", () => {
  render(<Home />);

  expect(screen.getByRole("banner")).toBeDefined();
  expect(
    screen.getByRole("heading", { level: 1, name: "WorkBot" }),
  ).toBeDefined();
  expect(
    screen.getByText(/AI assistant and workflow engine for operations/),
  ).toBeDefined();
});

test.each([
  ["Open settings", "/settings"],
  ["Check health", "/api/health"],
])("%s links to %s", (name, href) => {
  render(<Home />);

  expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(href);
});

test("outlines the health check button", () => {
  render(<Home />);

  // Both classes together would leave the border invisible.
  const { classList } = screen.getByRole("link", { name: "Check health" });
  expect(classList.contains("border-border")).toBe(true);
  expect(classList.contains("border-transparent")).toBe(false);
});

test("has a descriptive title and is its own canonical page", () => {
  expect(metadata.title).toEqual({
    absolute: "WorkBot | AI assistant and workflow engine",
  });
  expect(metadata.alternates?.canonical).toBe("/");
});
