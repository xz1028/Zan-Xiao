import { notFound } from "next/navigation"
import { isLocale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionaries"

import { Reveal } from "@/components/localized/reveal"
import { Footer, Header } from "@/components/localized/shell"

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = getDictionary(locale)
  return (
    <div className="zx-site">
      <a className="zx-skip" href="#main-content">
        {d.accessibility.skip}
      </a>
      <Header locale={locale} />
      <main id="main-content" tabIndex={-1} className="zx-main">
        {children}
      </main>
      <Footer locale={locale} />
      <Reveal />
    </div>
  )
}
