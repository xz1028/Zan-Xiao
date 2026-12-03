import { createHash } from "node:crypto"
import { existsSync, readFileSync } from "node:fs"
import { expect, it } from "vitest"

import { CV } from "./contact"

it("serves the supplied English PDF unchanged under the ZX filename", () => {
  expect(CV.href).toBe("/ZX-CV.pdf")
  expect(CV.filename).toBe("ZX-CV.pdf")
  const pdf = readFileSync(`public${CV.href}`)
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-")
  expect(createHash("sha256").update(pdf).digest("hex")).toBe(
    "dd56c03678b6d052fc403581e84c12255aaafe88430f57c0758648bb2c8418cb"
  )
  expect(existsSync("public/cv.docx")).toBe(false)
})
