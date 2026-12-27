import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

import RootLayout, { metadata } from "./layout";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "geist-sans" }),
  Geist_Mono: () => ({ variable: "geist-mono" }),
}));

test("renders the page, then the footer, in an English document with both fonts", () => {
  const html = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <p>Page content</p>
    </RootLayout>,
  );
  const page = new DOMParser().parseFromString(html, "text/html");

  expect(page.documentElement.lang).toBe("en");
  expect(page.documentElement.classList.contains("geist-sans")).toBe(true);
  expect(page.documentElement.classList.contains("geist-mono")).toBe(true);
  const [content, footer] = page.body.children;
  expect(content.textContent).toBe("Page content");
  expect(footer.tagName).toBe("FOOTER");
});

test("adds the product name to page titles and link previews", () => {
  expect(metadata.title).toEqual({
    default: "WorkBot",
    template: "%s | WorkBot",
  });
  expect(metadata.openGraph).toMatchObject({ siteName: "WorkBot" });
});

test("leaves the canonical URL to each page", () => {
  expect(metadata.alternates).toBeUndefined();
});
