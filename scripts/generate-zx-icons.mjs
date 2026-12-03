import { readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

// Read the shared literal without requiring a TypeScript runtime or loader.
const geometryUrl = new URL(
  "../src/features/portfolio/components/anx-mark-solid-geometry.ts",
  import.meta.url
)
const geometry = await readFile(geometryUrl, "utf8")
const glyphPath = geometry.match(/export const GLYPH_PATH =\s*"([^"]+)"/)?.[1]

if (!glyphPath) {
  throw new Error("The shared ZX GLYPH_PATH literal was not found")
}

function svg(color, { maskable = false, background = false } = {}) {
  // The maskable mark fits inside the central 80% safe circle.
  const position = maskable ? "96 176" : "48 152"
  const scale = maskable ? ".625" : ".8125"
  const backdrop = background
    ? '<rect width="512" height="512" fill="#ffffff"/>'
    : ""

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${backdrop}<path fill="${color}" transform="translate(${position}) scale(${scale})" d="${glyphPath}"/></svg>\n`
}

const publicUrl = new URL("../public/", import.meta.url)
await writeFile(new URL("favicon.svg", publicUrl), svg("#09090b"))
await writeFile(new URL("favicon-dark.svg", publicUrl), svg("#fafafa"))

for (const [filename, size, maskable] of [
  ["apple-touch-icon.png", 180, false],
  ["icon-192x192.png", 192, false],
  ["icon-512x512.png", 512, false],
  ["maskable-icon.png", 512, true],
]) {
  await sharp(Buffer.from(svg("#09090b", { maskable, background: true })))
    .resize(size, size)
    .png()
    .toFile(fileURLToPath(new URL(filename, publicUrl)))
}

console.log("Generated ZX favicons and app icons from the shared geometry")
