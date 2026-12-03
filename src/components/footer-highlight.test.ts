import { expect, it } from "vitest"

import { footerHighlightPosition } from "./footer-highlight"

it("maps the pointer across the footer and clamps its boundary", () => {
  expect(footerHighlightPosition(150, 100, 200, false, "mouse")).toBe(0.25)
  expect(footerHighlightPosition(50, 100, 200, false, "mouse")).toBe(0)
  expect(footerHighlightPosition(400, 100, 200, false, "mouse")).toBe(1)
})
it("keeps a centered static highlight for reduced motion and touch", () => {
  expect(footerHighlightPosition(150, 100, 200, true, "mouse")).toBe(0.5)
  expect(footerHighlightPosition(150, 100, 200, false, "touch")).toBe(0.5)
  expect(footerHighlightPosition(150, 100, 0, false, "mouse")).toBe(0.5)
})
