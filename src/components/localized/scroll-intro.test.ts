import { expect, it } from "vitest"

import { scrollIntroIndex } from "./scroll-intro-position"

it.each([
  [800, 1200, 360, 80, 3, 0],
  [80, 1200, 360, 80, 3, 0],
  [-340, 1200, 360, 80, 3, 1],
  [-760, 1200, 360, 80, 3, 2],
  [-9000, 1200, 360, 80, 3, 2],
  [80, 360, 360, 80, 3, 0],
  [-340, 1200, 360, 80, 1, 0],
  [-340, 1200, 360, 80, 0, 0],
])(
  "selects an in-range introduction for top=%s",
  (top, height, panelHeight, offset, count, expected) => {
    expect(scrollIntroIndex(top, height, panelHeight, offset, count)).toBe(
      expected
    )
  }
)
