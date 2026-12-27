import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import NotFound, { metadata } from "./not-found";

afterEach(cleanup);

test("says the page was not found", () => {
  render(<NotFound />);

  expect(
    screen.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeDefined();
  expect(screen.getByText(/doesn't exist, or it may have moved/)).toBeDefined();
});

test("links back to the home page", () => {
  render(<NotFound />);

  const link = screen.getByRole("link", { name: "Go to home" });
  expect(link.getAttribute("href")).toBe("/");
});

test("names the problem in the tab title", () => {
  expect(metadata.title).toEqual({ absolute: "Page not found | WorkBot" });
});
