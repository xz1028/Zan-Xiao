import { expect, it } from "vitest"

import { getDisplayedProjects } from "./projects"

it("puts AI and electrical intersections first without dropping the full list", () => {
  const projects = [
    { id: "other" },
    { id: "resume-mass-apply" },
    { id: "smart-charging" },
    { id: "urban-integrated-energy" },
    { id: "wind-power-forecasting" },
  ]
  expect(getDisplayedProjects(projects, false).map((p) => p.id)).toEqual([
    "wind-power-forecasting",
    "smart-charging",
    "urban-integrated-energy",
    "resume-mass-apply",
  ])
  expect(getDisplayedProjects(projects, true)).toHaveLength(5)
  expect(getDisplayedProjects([], false)).toEqual([])
})
