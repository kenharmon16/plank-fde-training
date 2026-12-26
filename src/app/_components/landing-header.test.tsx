import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { LandingHeader } from "./landing-header";

afterEach(cleanup);

test("shows the product name", () => {
  render(<LandingHeader />);

  expect(within(screen.getByRole("banner")).getByText("WorkBot")).toBeDefined();
});

test("links to settings from the navigation", () => {
  render(<LandingHeader />);

  const link = within(screen.getByRole("navigation")).getByRole("link", {
    name: "Settings",
  });
  expect(link.getAttribute("href")).toBe("/settings");
});
