import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata, type LocaleParams } from "@/i18n/page"

import { Contact } from "@/components/localized/sections"

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await pageLocale(params), "contact")
}
export default async function ContactPage({ params }: LocaleParams) {
  const locale = await pageLocale(params),
    d = getDictionary(locale)
  return (
    <>
      <header className="zx-page-heading">
        <p className="zx-eyebrow">{d.nav.contact}</p>
        <h1>{d.sections.contactTitle}</h1>
      </header>
      <Contact locale={locale} />
    </>
  )
}
