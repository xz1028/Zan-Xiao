import { GLYPH_PATH } from "@/features/portfolio/components/anx-mark-solid-geometry"

export default function Page() {
  return (
    <div className="max-w-screen overflow-x-clip">
      <div className="mx-auto flex min-h-screen items-center px-6 md:max-w-3xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 256"
          role="img"
          aria-label="ZX · Zan Xiao"
          className="h-auto w-full"
        >
          <path fill="currentColor" d={GLYPH_PATH} />
        </svg>
      </div>
    </div>
  )
}
