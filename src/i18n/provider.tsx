"use client"

import { createContext, useContext, useEffect } from "react"

import { isLocale, localeHref, type Locale } from "./config"
import { getDictionary, type Dictionary } from "./dictionaries"
import { saveLocale } from "./preferences"

const I18nContext = createContext<{ locale: Locale; dictionary: Dictionary }>({
  locale: "en",
  dictionary: getDictionary("en"),
})
export const useI18n = () => useContext(I18nContext)
export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale
  dictionary: Dictionary
  children: React.ReactNode
}) {
  useEffect(() => {
    const url = new URL(location.href)
    if (url.searchParams.has("zx_auto")) {
      url.searchParams.delete("zx_auto")
      let saved: string | null = null
      try {
        saved = localStorage.getItem("zx.locale")
      } catch {
        /* Keep server-selected locale. */
      }
      if (isLocale(saved) && saved !== locale) {
        location.replace(
          localeHref(`${url.pathname}${url.search}${url.hash}`, saved)
        )
        return
      }
      history.replaceState(
        history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`
      )
    }
    saveLocale(locale)
  }, [locale])
  return (
    <I18nContext.Provider value={{ locale, dictionary }}>
      {children}
    </I18nContext.Provider>
  )
}
