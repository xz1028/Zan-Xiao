import { expect, it } from "vitest"

import { getPressOffset } from "./anx-mark-solid-geometry"

it("keeps the ZX face stationary when reduced motion is requested", () => {
  expect(getPressOffset(true)).toEqual({ x: 0, y: 0 })
  expect(getPressOffset(false)).toEqual({ x: 16.12, y: 16.12 })
})
