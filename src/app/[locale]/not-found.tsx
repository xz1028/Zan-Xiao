"use client"

import { useI18n } from "@/i18n/provider"

export default function NotFound() {
  const { locale, dictionary: d } = useI18n()
  return (
    <section className="zx-page-heading">
      <h1>{d.empty.missingTitle}</h1>
      <p>{d.empty.missingText}</p>
      <a className="zx-button" href={`/${locale}`}>
        {d.actions.back}
      </a>
    </section>
  )
}
