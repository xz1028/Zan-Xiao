"use client"

import { useId } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  GLYPH_PATH,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from "@/features/portfolio/components/anx-mark-solid-geometry"

import { footerHighlightPosition } from "./footer-highlight"

export function SiteFooterInteractiveLogotype() {
  const gradientId = `zx-footer-highlight-${useId()}`
  const reducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0.5)
  const gradientX = useSpring(useTransform(pointerX, [0, 1], [0, VIEW_WIDTH]), {
    stiffness: 150,
    damping: 25,
  })

  return (
    <div
      className="zx-footer-mark select-none"
      aria-hidden="true"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerX.set(
          footerHighlightPosition(
            event.clientX,
            bounds.left,
            bounds.width,
            Boolean(reducedMotion),
            event.pointerType
          )
        )
      }}
      onPointerLeave={() => pointerX.set(0.5)}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <motion.linearGradient
            id={gradientId}
            x1={reducedMotion ? VIEW_WIDTH / 2 : gradientX}
            y1="1"
            x2={VIEW_WIDTH / 2}
            y2={VIEW_HEIGHT}
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0.625"
              stopColor="var(--foreground)"
              stopOpacity="0"
            />
            <stop offset="1" stopColor="var(--foreground)" />
          </motion.linearGradient>
        </defs>
        <path
          d={GLYPH_PATH}
          fill="currentColor"
          fillOpacity="0.025"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        <path d={GLYPH_PATH} fill={`url(#${gradientId})`} />
      </svg>
    </div>
  )
}
