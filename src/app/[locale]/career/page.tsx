import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata, type LocaleParams } from "@/i18n/page"

import {
  About,
  Awards,
  CvLink,
  Experience,
  Leadership,
  Projects,
  TechStack,
} from "@/components/localized/sections"

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await pageLocale(params), "career")
}
export default async function Career({ params }: LocaleParams) {
  const locale = await pageLocale(params),
    d = getDictionary(locale)
  return (
    <>
      <header className="zx-page-heading">
        <p className="zx-eyebrow">{d.nav.career}</p>
        <h1>{d.sections.careerTitle}</h1>
        <CvLink locale={locale} />
      </header>
      <About locale={locale} />
      <Projects locale={locale} all />
      <Experience locale={locale} />
      <TechStack locale={locale} />
      <Awards locale={locale} />
      <Leadership locale={locale} />
    </>
  )
}
