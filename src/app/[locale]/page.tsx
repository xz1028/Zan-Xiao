import { getDictionary } from "@/i18n/dictionaries"
import { pageLocale, pageMetadata, type LocaleParams } from "@/i18n/page"

import {
  About,
  Awards,
  Contact,
  CvLink,
  Experience,
  Leadership,
  Projects,
  Publications,
  TechStack,
} from "@/components/localized/sections"
import { AnxMarkSolid } from "@/features/portfolio/components/anx-mark-solid"
import { CONTACT } from "@/features/portfolio/data/career"

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await pageLocale(params), "home")
}
export default async function Home({ params }: LocaleParams) {
  const locale = await pageLocale(params),
    d = getDictionary(locale)
  return (
    <>
      <section className="zx-hero">
        <figure className="zx-hero-mark">
          <AnxMarkSolid />
          <figcaption>{d.brand.figure}</figcaption>
        </figure>
        <div className="zx-hero-copy">
          <p className="zx-eyebrow">{d.hero.eyebrow}</p>
          <h1>
            {d.brand.name}
            <span>{d.hero.title}</span>
          </h1>
          <p className="zx-intro">{d.hero.intro}</p>
          <p className="zx-hero-detail">{d.hero.detail}</p>
          <div className="zx-actions">
            <a className="zx-button zx-button-primary" href="#projects">
              {d.hero.projects} ↗
            </a>
            <a className="zx-button" href="#publications">
              {d.hero.papers}
            </a>
            <CvLink locale={locale} />
            <a className="zx-button" href={`mailto:${CONTACT.email}`}>
              {d.actions.email} ↗
            </a>
          </div>
        </div>
      </section>
      <About locale={locale} />
      <Projects locale={locale} />
      <Publications locale={locale} />
      <Experience locale={locale} />
      <TechStack locale={locale} />
      <Awards locale={locale} />
      <Leadership locale={locale} />
      <Contact locale={locale} />
    </>
  )
}
