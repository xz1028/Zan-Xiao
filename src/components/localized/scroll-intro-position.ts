export function scrollIntroIndex(
  top: number,
  height: number,
  panelHeight: number,
  offset: number,
  count: number
): number {
  const distance = height - panelHeight
  if (count < 2 || distance <= 0) return 0
  const progress = Math.max(0, Math.min(1, (offset - top) / distance))
  return Math.min(count - 1, Math.floor(progress * count))
}
