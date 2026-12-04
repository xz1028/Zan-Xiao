"use client"

import { useEffect, useSyncExternalStore } from "react"
import { useI18n } from "@/i18n/provider"
import { useTheme } from "next-themes"

import { META_THEME_COLORS } from "@/config/site"

const subscribe = () => () => {}
export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const { dictionary: d } = useI18n()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute(
      "content",
      resolvedTheme === "dark"
        ? META_THEME_COLORS.dark
        : META_THEME_COLORS.light
    )
  }, [resolvedTheme])
  return (
    <label className="zx-theme">
      <span className="sr-only">{d.theme.label}</span>
      <select
        className="zx-control"
        aria-label={d.theme.label}
        value={mounted ? (theme ?? "system") : "system"}
        disabled={!mounted}
        onPointerDown={(event) => {
          event.currentTarget.dataset.pointerFocus = "true"
        }}
        onBlur={(event) => {
          delete event.currentTarget.dataset.pointerFocus
        }}
        onKeyDown={(event) => {
          delete event.currentTarget.dataset.pointerFocus
        }}
        onChange={(event) => setTheme(event.target.value)}
      >
        {(["light", "dark", "system"] as const).map((mode) => (
          <option value={mode} key={mode}>
            {d.theme[mode]}
          </option>
        ))}
      </select>
    </label>
  )
}
