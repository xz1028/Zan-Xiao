import type { MetadataRoute } from "next"
import { locales } from "@/i18n/config"
import { getPosts } from "@/i18n/posts"

import { SITE_INFO } from "@/config/site"

export const dynamic = "force-static"
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/research",
    "/career",
    "/contact",
    "/blog",
    ...getPosts("en").map((p) => `/blog/${p.slug}`),
  ]
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_INFO.url}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path ? 0.7 : 1,
      alternates: {
        languages: {
          "zh-CN": `${SITE_INFO.url}/zh${path}`,
          en: `${SITE_INFO.url}/en${path}`,
        },
      },
    }))
  )
}
