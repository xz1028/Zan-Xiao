import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SITE_INFO } from "@/config/site"

import { isLocale, type Locale } from "./config"
import { getDictionary } from "./dictionaries"

export type LocaleParams = { params: Promise<{ locale: string }> }
export async function pageLocale(
  params: LocaleParams["params"]
): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}
export function pageMetadata(
  locale: Locale,
  key: "home" | "research" | "career" | "blog" | "contact",
  suffix = ""
): Metadata {
  const d = getDictionary(locale),
    path = key === "home" ? "" : `/${key}${suffix}`
  const title = key === "home" ? d.brand.field : d.nav[key]
  return {
    title,
    description: d.hero.intro,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { "zh-CN": `/zh${path}`, en: `/en${path}` },
    },
    openGraph: {
      title,
      description: d.hero.intro,
      url: `/${locale}${path}`,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? "en_US" : "zh_CN",
      siteName: d.brand.name,
      images: [
        {
          url: `${SITE_INFO.url}/og/simple?title=${encodeURIComponent(d.brand.name)}&description=${encodeURIComponent(d.brand.field)}`,
          width: 1200,
          height: 630,
          alt: d.brand.field,
        },
      ],
    },
  }
}
