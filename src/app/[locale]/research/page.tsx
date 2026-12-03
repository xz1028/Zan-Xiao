import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata, type LocaleParams } from "@/i18n/page"

import { Directions, Publications } from "@/components/localized/sections"

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await pageLocale(params), "research")
}
export default async function Research({ params }: LocaleParams) {
  const locale = await pageLocale(params),
    d = getDictionary(locale)
  return (
    <>
      <header className="zx-page-heading">
        <p className="zx-eyebrow">{d.nav.research}</p>
        <h1>{d.sections.researchTitle}</h1>
      </header>
      <Directions locale={locale} />
      <Publications locale={locale} />
    </>
  )
}
