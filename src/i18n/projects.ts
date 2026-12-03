const featured = [
  "wind-power-forecasting",
  "smart-charging",
  "urban-integrated-energy",
  "resume-mass-apply",
]
export function getDisplayedProjects<T extends { id: string }>(
  projects: T[],
  all: boolean
): T[] {
  const selected = featured.flatMap((id) =>
    projects.filter((project) => project.id === id)
  )
  return all
    ? [
        ...selected,
        ...projects.filter((project) => !featured.includes(project.id)),
      ]
    : selected
}
