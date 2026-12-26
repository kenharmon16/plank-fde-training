import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import Home from "./page";

afterEach(cleanup);

test("shows the page heading", () => {
  render(<Home />);

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toContain("To get started");
});

test("links to the documentation", () => {
  render(<Home />);

  const link = screen.getByRole("link", { name: "Documentation" });
  expect(link.getAttribute("href")).toContain("https://nextjs.org/docs");
});
