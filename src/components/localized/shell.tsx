import type { Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionaries"

import { GitHubIcon } from "@/components/icons"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { ThemeToggle } from "@/components/theme-toggle"
import { CONTACT } from "@/features/portfolio/data/career"

import { LanguageToggle } from "./controls"

export function Header({ locale }: { locale: Locale }) {
  const d = getDictionary(locale)
  return (
    <header className="zx-header">
      <div className="zx-header-inner">
        <a className="zx-signature" href={`/${locale}`} aria-label={d.nav.home}>
          {d.brand.initials}
        </a>
        <nav aria-label={d.nav.label} className="zx-nav">
          {(["research", "career", "blog", "contact"] as const).map((key) => (
            <a key={key} href={`/${locale}/${key}`}>
              {d.nav[key]}
            </a>
          ))}
        </nav>
        <div className="zx-controls">
          <a
            className="zx-control"
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={d.actions.github}
          >
            <GitHubIcon className="size-4" aria-hidden />
          </a>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
export function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale)
  return (
    <footer className="zx-footer">
      <div className="zx-footer-line">
        <div>
          <strong>{d.brand.rights}</strong>
          <p>{d.brand.footer}</p>
        </div>
        <a
          href="https://github.com/xz1028/Zan-Xiao"
          target="_blank"
          rel="noopener noreferrer"
        >
          {d.brand.source} ↗
        </a>
      </div>
      <SiteFooterInteractiveLogotype />
    </footer>
  )
}
