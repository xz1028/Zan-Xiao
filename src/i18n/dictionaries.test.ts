import { describe, expect, it } from "vitest"

import { getContent } from "./content"
import { getDictionary } from "./dictionaries"
import { getPosts } from "./posts"

function leaves(value: unknown, prefix = ""): string[] {
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) =>
      leaves(v, `${prefix}.${k}`)
    )
  return [prefix]
}
describe("bilingual public content", () => {
  it("has the same complete interface keys in both languages", () => {
    expect(leaves(getDictionary("zh"))).toEqual(leaves(getDictionary("en")))
  })
  it("preserves publication titles and project identities between languages", () => {
    expect(getContent("zh").projects.map((p) => p.id)).toEqual(
      getContent("en").projects.map((p) => p.id)
    )
    expect(getContent("zh").publications.map((p) => p.title)).toEqual(
      getContent("en").publications.map((p) => p.title)
    )
  })
  it("has a translated body for every existing note", () => {
    const en = getPosts("en"),
      zh = getPosts("zh")
    expect(en).toHaveLength(5)
    expect(zh.map((p) => p.slug)).toEqual(en.map((p) => p.slug))
    for (const p of zh) expect(p.content).toMatch(/[\u4e00-\u9fff]/)
  })
})
