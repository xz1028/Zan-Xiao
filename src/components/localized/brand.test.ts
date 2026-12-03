import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { GLYPH_PATH } from "@/features/portfolio/components/anx-mark-solid-geometry"

it("draws the same true ZX glyph in the footer", () => {
  const html = renderToStaticMarkup(
    createElement(SiteFooterInteractiveLogotype)
  )
  expect(html).toContain(GLYPH_PATH)
  expect(html).toContain('viewBox="0 0 512 256"')
})
