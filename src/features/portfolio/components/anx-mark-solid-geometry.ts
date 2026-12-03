export const VIEW_WIDTH = 512
export const VIEW_HEIGHT = 256

/** Extrusion direction and depth, in viewBox units. */
export const DEPTH_X = 26
export const DEPTH_Y = 26
export const STEPS = 14

/** How far the face retreats when pressed, as a fraction of the depth. */
export const PRESS_FRACTION = 0.62

export const GLYPH_PATH =
  "M0 0h224v32H0zM160 32h64v32h-64zM128 64h64v32h-64zM96 96h64v32H96zM64 128h64v32H64zM32 160h64v32H32zM0 192h64v32H0zM0 224h224v32H0zM288 0h64v32h-64zM448 0h64v32h-64zM320 32h64v32h-64zM416 32h64v32h-64zM352 64h64v32h-64zM352 96h64v32h-64zM352 128h64v32h-64zM320 160h64v32h-64zM416 160h64v32h-64zM288 192h64v32h-64zM448 192h64v32h-64zM288 224h64v32h-64zM448 224h64v32h-64z"

/** Offset fractions from the face (0) back to the full depth (1). */
export function getLayers() {
  return Array.from({ length: STEPS + 1 }, (_, i) => 1 - i / STEPS)
}

export function getPressOffset(reducedMotion: boolean) {
  return reducedMotion
    ? { x: 0, y: 0 }
    : { x: DEPTH_X * PRESS_FRACTION, y: DEPTH_Y * PRESS_FRACTION }
}
