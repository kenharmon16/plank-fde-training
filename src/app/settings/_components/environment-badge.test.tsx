import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { EnvironmentBadge } from "./environment-badge";

afterEach(cleanup);

test.each([
  ["production", "Production", "default"],
  ["preview", "Preview", "secondary"],
  ["development", "Development", "outline"],
  ["local", "Local", "outline"],
] as const)("shows %s as a %s badge", (environment, label, variant) => {
  render(<EnvironmentBadge environment={environment} />);

  expect(screen.getByText(label).getAttribute("data-variant")).toBe(variant);
});
