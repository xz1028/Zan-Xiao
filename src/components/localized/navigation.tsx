"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { useI18n } from "@/i18n/provider"

export function Navigation() {
  const { locale, dictionary: d } = useI18n(),
    pathname = usePathname()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener("keydown", close)
    return () => document.removeEventListener("keydown", close)
  }, [open])
  return (
    <div className="zx-nav-wrap">
      <button
        ref={trigger}
        type="button"
        className="zx-control zx-nav-trigger"
        aria-label={open ? d.nav.close : d.nav.open}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <path d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <nav
        id="primary-navigation"
        aria-label={d.nav.label}
        className="zx-nav"
        data-open={open}
      >
        {(["home", "research", "career", "blog", "contact"] as const).map(
          (key) => {
            const href = `/${locale}${key === "home" ? "" : `/${key}`}`
            return (
              <a
                key={key}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {d.nav[key]}
              </a>
            )
          }
        )}
      </nav>
    </div>
  )
}
