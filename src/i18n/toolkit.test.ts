import { describe, expect, it } from "vitest"

import { getContent } from "./content"
import { groupToolkit } from "./toolkit"

describe("grouped technical toolkit", () => {
  it("keeps tools, methods and language ability distinct", () => {
    const groups = groupToolkit([
      { id: "python", label: "Python" },
      { id: "time-series", label: "Time-series modelling" },
      { id: "matlab", label: "MATLAB/Simulink" },
      { id: "english", label: "English (IELTS 6.5)" },
    ])
    expect(groups.map((group) => group.id)).toEqual([
      "data",
      "engineering",
      "languages",
    ])
    expect(groups[0].tools.map((skill) => skill.id)).toEqual(["python"])
    expect(groups[0].practices.map((skill) => skill.id)).toEqual([
      "time-series",
    ])
    expect(groupToolkit([])).toEqual([])
  })
  it("shows every supplied skill exactly once in both languages", () => {
    for (const locale of ["en", "zh"] as const) {
      const skills = getContent(locale).skills
      const groups = groupToolkit(skills)
      const ids = groups.flatMap((group) =>
        [...group.tools, ...group.practices].map((skill) => skill.id)
      )
      expect(groups.map((group) => group.id)).toEqual([
        "data",
        "agents",
        "engineering",
        "web",
        "languages",
      ])
      expect(ids).toHaveLength(34)
      expect(new Set(ids).size).toBe(skills.length)
      expect(ids.slice().sort()).toEqual(skills.map((skill) => skill.id).sort())
    }
  })
})
