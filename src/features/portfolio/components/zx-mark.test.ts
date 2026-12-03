import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import { AnxMarkSolid } from "./anx-mark-solid"
import { GLYPH_PATH } from "./anx-mark-solid-geometry"

it("keeps the full original ZX geometry inside a keyboard-operable button", () => {
  const html = renderToStaticMarkup(createElement(AnxMarkSolid))
  expect(html).toContain("<button")
  expect(html).toContain('type="button"')
  expect(html).toContain('aria-label="Interactive ZX monogram"')
  expect(html).toContain('viewBox="0 0 538 282"')
  expect(html).toContain(GLYPH_PATH)
})
