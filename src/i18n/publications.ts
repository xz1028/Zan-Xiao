export type PublicationStatus = "published" | "submitted" | "in-preparation"

const stages: PublicationStatus[] = ["published", "submitted", "in-preparation"]

export function getPublicationGroups<T extends { status: PublicationStatus }>(
  items: T[]
): { status: PublicationStatus; items: T[] }[] {
  return stages.flatMap((status) => {
    const group = items.filter((item) => item.status === status)
    return group.length ? [{ status, items: group }] : []
  })
}
