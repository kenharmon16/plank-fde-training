import { expect, test } from "vitest";

import { cn } from "@/lib/utils";

test("joins class names and skips falsy values", () => {
  expect(cn("flex", false, undefined, "gap-2")).toBe("flex gap-2");
});

test("lets a later Tailwind class override an earlier one", () => {
  expect(cn("px-2 text-sm", "px-4")).toBe("text-sm px-4");
});
