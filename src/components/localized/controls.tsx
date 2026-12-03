"use client"

import { usePathname } from "next/navigation"
import { localeHref } from "@/i18n/config"
import { saveLocale } from "@/i18n/preferences"
import { useI18n } from "@/i18n/provider"

export function LanguageToggle() {
  const { locale, dictionary: d } = useI18n()
  const pathname = usePathname()
  const next = locale === "en" ? "zh" : "en"
  return (
    <button
      className="zx-control"
      type="button"
      lang={next}
      aria-label={`${d.actions.language}: ${next === "zh" ? d.actions.chinese : d.actions.english}`}
      onClick={() => {
        saveLocale(next)
        location.assign(
          localeHref(`${pathname}${location.search}${location.hash}`, next)
        )
      }}
    >
      {next === "zh" ? d.actions.chinese : d.actions.english}
    </button>
  )
}
