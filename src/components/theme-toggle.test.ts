import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import { ThemeToggle } from "./theme-toggle"

it("offers explicit light, dark and system selections", () => {
  const html = renderToStaticMarkup(createElement(ThemeToggle))
  expect(html).toContain("<select")
  for (const mode of ["light", "dark", "system"])
    expect(html).toContain(`value="${mode}"`)
})
