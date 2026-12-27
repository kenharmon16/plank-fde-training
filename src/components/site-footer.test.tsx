import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SiteFooter } from "./site-footer";

afterEach(cleanup);

test("shows the product name, tagline and copyright", () => {
  render(<SiteFooter />);

  const footer = within(screen.getByRole("contentinfo"));
  expect(footer.getByText("WorkBot")).toBeDefined();
  expect(footer.getByText("AI assistant and workflow engine")).toBeDefined();
  expect(footer.getByText("© 2026 WorkBot")).toBeDefined();
});

test.each([
  ["Home", "/"],
  ["Settings", "/settings"],
  ["GitHub", "https://github.com/kenharmon16/plank-fde-training"],
])("%s links to %s", (name, href) => {
  render(<SiteFooter />);

  const nav = within(screen.getByRole("navigation", { name: "Footer" }));
  expect(nav.getByRole("link", { name }).getAttribute("href")).toBe(href);
});
