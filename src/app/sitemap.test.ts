import { expect, it } from "vitest"

import sitemap from "./sitemap"

it("indexes only available bilingual pages and notes", () => {
  const pages = sitemap()
  expect(pages).toHaveLength(20)
  for (const page of pages) {
    expect(new URL(page.url).pathname).toMatch(/^\/(zh|en)(\/|$)/)
    expect(page.url).not.toMatch(
      /craft|sponsors|testimonials|templates|bookmarks/
    )
    expect(page.alternates?.languages).toHaveProperty("zh-CN")
    expect(page.alternates?.languages).toHaveProperty("en")
  }
})
