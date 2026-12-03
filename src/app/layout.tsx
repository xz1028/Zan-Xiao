import "@/styles/globals.css"
import "@/styles/zx.css"

import type { Metadata, Viewport } from "next"
import { headers } from "next/headers"
import Script from "next/script"
import { isLocale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionaries"
import { I18nProvider } from "@/i18n/provider"
import { GoogleTagManager } from "@next/third-parties/google"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import type { WebSite, WithContext } from "schema-dts"

import { JSON_LD_ID, personJsonLd } from "@/config/json-ld"
import { META_THEME_COLORS, SITE_INFO, X_HANDLE } from "@/config/site"
import { fontVariables } from "@/lib/fonts"
import { JsonLdScript } from "@/lib/json-ld"
import { Providers } from "@/components/providers"
import { USER } from "@/features/portfolio/data/user"

function getWebSiteJsonLd(locale: "zh" | "en"): WithContext<WebSite> {
  const d = getDictionary(locale)
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": JSON_LD_ID.website,
    name: d.brand.name,
    url: SITE_INFO.url,
    description: d.hero.intro,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    author: { ...personJsonLd, name: d.brand.name, description: d.hero.intro },
  }
}

// Thanks @shadcn-ui, @tailwindcss
const darkModeScript = String.raw`
  try {
    if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
    }
  } catch (_) {}

  try {
    if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) {
      document.documentElement.classList.add('os-macos')
    }
  } catch (_) {}
`

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    template: `%s – ${SITE_INFO.name}`,
    default: USER.jobTitle
      ? `${USER.displayName} – ${USER.jobTitle}`
      : USER.displayName,
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  applicationName: SITE_INFO.name,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  // No page opts out of indexing; declaring the snippet limits keeps Google
  // from truncating the long-form titles this site uses.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  authors: [
    {
      name: USER.displayName,
      url: SITE_INFO.url,
    },
  ],
  creator: USER.username,
  openGraph: {
    siteName: SITE_INFO.name,
    url: "/",
    type: "profile",
    locale: "zh_CN",
    firstName: USER.firstName,
    lastName: USER.lastName,
    username: USER.username,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [SITE_INFO.ogImage],
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.svg",
        sizes: "any",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: {
      url: "/apple-touch-icon.png",
      type: "image/png",
      sizes: "180x180",
    },
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const requested = (await headers()).get("x-zx-locale")
  const d = getDictionary(isLocale(requested) ? requested : "en")
  return {
    ...baseMetadata,
    title: {
      template: `%s – ${d.brand.name}`,
      default: `${d.brand.name} · ${d.brand.field}`,
    },
    description: d.hero.intro,
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: META_THEME_COLORS.light,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const requestedLocale = (await headers()).get("x-zx-locale")
  const locale = isLocale(requestedLocale) ? requestedLocale : "en"
  const dictionary = getDictionary(locale)
  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: darkModeScript }}
        />
        {/*
          Thanks @tailwindcss. We inject the script via the `<Script/>` tag again,
          since we found the regular `<script>` tag to not execute when rendering a not-found page.
         */}
        <Script src={`data:text/javascript;base64,${btoa(darkModeScript)}`} />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var value = localStorage.getItem('avatarLights');
                document.documentElement.dataset.avatarLights = JSON.parse(value || '"on"');
              } catch(_) {}
            `,
          }}
        />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var value = localStorage.getItem('sidebarOpen');
                document.documentElement.dataset.sidebarOpen = JSON.parse(value || 'true');
              } catch(_) {}
            `,
          }}
        />
        <JsonLdScript data={getWebSiteJsonLd(locale)} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${dictionary.brand.name} – ${dictionary.nav.blog}`}
          href="/blog/rss"
        />
      </head>

      {process.env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      )}

      <body>
        <I18nProvider locale={locale} dictionary={dictionary}>
          <Providers>
            <NuqsAdapter>{children}</NuqsAdapter>
          </Providers>
        </I18nProvider>
      </body>
    </html>
  )
}
