import { describe, expect, it } from "vitest"

import { localeHref, selectLocale } from "./config"

describe("locale navigation", () => {
  it("prefers a valid saved language", () => {
    expect(selectLocale("zh", "en-US")).toBe("zh")
  })
  it("honours browser language weights and Chinese variants", () => {
    expect(selectLocale(undefined, "en;q=0.4,zh-TW;q=0.9")).toBe("zh")
    expect(selectLocale("broken", "fr,zh-CN;q=0.8,en;q=0.6")).toBe("zh")
    expect(selectLocale(undefined, "zh;q=0,en;q=0.5")).toBe("en")
  })
  it("falls back safely for unsupported or absent preferences", () => {
    expect(selectLocale(undefined, "fr")).toBe("en")
    expect(selectLocale(undefined, null)).toBe("en")
  })
  it("replaces only the locale and retains route query and fragment", () => {
    expect(localeHref("/en/blog?q=1#note", "zh")).toBe("/zh/blog?q=1#note")
    expect(localeHref("/#research", "en")).toBe("/en#research")
    expect(localeHref("/research", "zh")).toBe("/zh/research")
  })
})
