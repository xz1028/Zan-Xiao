/**
 * Logotype: "ZX", matching the `anx-mark` monogram on a 32-unit cell grid.
 */
export function AnxWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 512 256"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        d="M0 0h224v32H0zM160 32h64v32h-64zM128 64h64v32h-64zM96 96h64v32H96zM64 128h64v32H64zM32 160h64v32H32zM0 192h64v32H0zM0 224h224v32H0zM288 0h64v32h-64zM448 0h64v32h-64zM320 32h64v32h-64zM416 32h64v32h-64zM352 64h64v32h-64zM352 96h64v32h-64zM352 128h64v32h-64zM320 160h64v32h-64zM416 160h64v32h-64zM288 192h64v32h-64zM448 192h64v32h-64zM288 224h64v32h-64zM448 224h64v32h-64z"
      />
    </svg>
  )
}

export function getWordmarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 256"><path fill="currentColor" d="M0 0h224v32H0zM160 32h64v32h-64zM128 64h64v32h-64zM96 96h64v32H96zM64 128h64v32H64zM32 160h64v32H32zM0 192h64v32H0zM0 224h224v32H0zM288 0h64v32h-64zM448 0h64v32h-64zM320 32h64v32h-64zM416 32h64v32h-64zM352 64h64v32h-64zM352 96h64v32h-64zM352 128h64v32h-64zM320 160h64v32h-64zM416 160h64v32h-64zM288 192h64v32h-64zM448 192h64v32h-64zM288 224h64v32h-64zM448 224h64v32h-64z"/></svg>`
}
