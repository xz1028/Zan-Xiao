export function footerHighlightPosition(
  clientX: number,
  left: number,
  width: number,
  reducedMotion: boolean,
  pointerType: string
): number {
  if (reducedMotion || pointerType === "touch" || width <= 0) return 0.5
  return Math.max(0, Math.min(1, (clientX - left) / width))
}
