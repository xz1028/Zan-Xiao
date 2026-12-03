import { GLYPH_PATH } from "@/features/portfolio/components/anx-mark-solid-geometry"

export function SiteFooterInteractiveLogotype() {
  return (
    <div className="zx-footer-mark" aria-hidden="true">
      <svg viewBox="0 0 512 256" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d={GLYPH_PATH}
          fill="currentColor"
          fillOpacity="0.025"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  )
}
