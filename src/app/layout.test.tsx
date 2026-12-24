import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

import RootLayout from "./layout";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "geist-sans" }),
  Geist_Mono: () => ({ variable: "geist-mono" }),
}));

test("renders the page inside an English document with both fonts", () => {
  const html = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <p>Page content</p>
    </RootLayout>,
  );
  const page = new DOMParser().parseFromString(html, "text/html");

  expect(page.documentElement.lang).toBe("en");
  expect(page.documentElement.classList.contains("geist-sans")).toBe(true);
  expect(page.documentElement.classList.contains("geist-mono")).toBe(true);
  expect(page.body.textContent).toBe("Page content");
});
