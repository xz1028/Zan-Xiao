export const locales = ["zh", "en"] as const
export type Locale = (typeof locales)[number]
export const isLocale = (value: unknown): value is Locale =>
  value === "zh" || value === "en"

export function selectLocale(
  saved?: string,
  acceptLanguage?: string | null
): Locale {
  if (isLocale(saved)) return saved
  const preferences = (acceptLanguage ?? "")
    .split(",")
    .map((part, index) => {
      const [language, ...options] = part.trim().split(";")
      const quality = options.find((option) => option.trim().startsWith("q="))
      return {
        language: language.toLowerCase(),
        q: quality ? Number(quality.trim().slice(2)) : 1,
        index,
      }
    })
    .filter(({ q }) => Number.isFinite(q) && q > 0 && q <= 1)
    .sort((a, b) => b.q - a.q || a.index - b.index)
  for (const { language } of preferences) {
    const base = language.split("-")[0]
    if (isLocale(base)) return base
  }
  return "en"
}

export function localeHref(path: string, locale: Locale): string {
  const withoutLocale = path.replace(/^\/(zh|en)(?=\/|\?|#|$)/, "")
  const suffix = withoutLocale.replace(/^\/(?=[?#]|$)/, "")
  return `/${locale}${suffix.startsWith("/") || !suffix || /^[?#]/.test(suffix) ? "" : "/"}${suffix}`
}
