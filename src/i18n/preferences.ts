import type { Locale } from "./config"

export function saveLocale(locale: Locale) {
  try {
    localStorage.setItem("zx.locale", locale)
  } catch {
    /* Private mode must not prevent navigation. */
  }
  try {
    document.cookie = `zx_locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`
  } catch {
    /* URL remains the language source when cookies are unavailable. */
  }
}
