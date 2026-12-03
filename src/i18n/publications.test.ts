import { describe, expect, it } from "vitest"

import { getContent } from "./content"
import { getPublicationGroups, type PublicationStatus } from "./publications"

describe("publication groups", () => {
  it("orders groups by publication stage while retaining item order", () => {
    const items: { title: string; status: PublicationStatus }[] = [
      { title: "Draft", status: "in-preparation" },
      { title: "Submitted", status: "submitted" },
      { title: "Published first", status: "published" },
      { title: "Published second", status: "published" },
    ]

    expect(getPublicationGroups(items)).toEqual([
      { status: "published", items: [items[2], items[3]] },
      { status: "submitted", items: [items[1]] },
      { status: "in-preparation", items: [items[0]] },
    ])
  })

  it("omits empty stages and handles an empty publication list", () => {
    expect(getPublicationGroups([])).toEqual([])
    expect(
      getPublicationGroups([{ title: "Draft", status: "in-preparation" }])
    ).toEqual([
      {
        status: "in-preparation",
        items: [{ title: "Draft", status: "in-preparation" }],
      },
    ])
  })

  it.each(["zh", "en"] as const)(
    "keeps the revised journal submission out of published work in %s",
    (locale) => {
      const groups = getPublicationGroups(getContent(locale).publications)
      expect(groups.map(({ status, items }) => [status, items.length])).toEqual(
        [
          ["published", 3],
          ["submitted", 1],
        ]
      )
      expect(groups[1].items[0].venue).toContain(
        "Electric Power Systems Research"
      )
      expect(groups[1].items[0].date).toBe("")
    }
  )
})
