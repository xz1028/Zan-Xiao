import { createElement } from "react"
import { renderToReadableStream, renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import Home from "@/app/[locale]/page"

import { Projects } from "./sections"

it("shows all eight CV projects and their contributions on the default project section", () => {
  const html = renderToStaticMarkup(createElement(Projects, { locale: "en" }))
  expect((html.match(/class="zx-project"/g) || []).length).toBe(8)
  for (const contribution of [
    "parent-child status",
    "N-1 contingency",
    "magnetic sweeping",
    "YOLOv8",
  ]) {
    expect(html).toContain(contribution)
  }
})

it.each(["en", "zh"] as const)(
  "renders the eight requested sections and labels internships in %s",
  async (locale) => {
    const element = await Home({ params: Promise.resolve({ locale }) })
    const stream = await renderToReadableStream(element)
    const html = await new Response(stream).text()
    const ids = [
      ...html.matchAll(/<section[^>]*class="zx-section"[^>]*id="([^"]+)"/g),
    ].map((m) => m[1])
    expect(ids).toEqual([
      "about",
      "projects",
      "publications",
      "experience",
      "skills",
      "honours",
      "leadership",
      "contact",
    ])
    expect((html.match(/aria-expanded="true"/g) || []).length).toBe(8)
    expect(html).not.toContain('id="notes"')
    expect(
      (html.match(/data-experience-kind="internship"/g) || []).length
    ).toBe(2)
    expect((html.match(/data-activity-id=/g) || []).length).toBe(5)
  }
)
