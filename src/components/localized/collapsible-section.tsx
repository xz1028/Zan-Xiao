"use client"

import { useState } from "react"

export function CollapsibleSection({
  id,
  title,
  number,
  collapseLabel,
  expandLabel,
  children,
}: {
  id: string
  title: string
  number?: string
  collapseLabel: string
  expandLabel: string
  children: React.ReactNode
}) {
  const [expanded, setExpanded] = useState(true)
  return (
    <section className="zx-section" id={id}>
      <header className="zx-section-heading">
        {number && (
          <span className="zx-index" aria-hidden>
            {number}
          </span>
        )}
        <h2>
          <a
            href={`#${id}`}
            aria-label={title}
            onClick={() => setExpanded(true)}
          >
            {title}
          </a>
        </h2>
        <button
          type="button"
          className="zx-section-toggle"
          aria-expanded={expanded}
          aria-controls={`${id}-content`}
          aria-label={`${expanded ? collapseLabel : expandLabel}: ${title}`}
          title={expanded ? collapseLabel : expandLabel}
          onClick={() => setExpanded((value) => !value)}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </header>
      <div
        className="zx-section-content"
        id={`${id}-content`}
        hidden={!expanded}
      >
        {children}
      </div>
    </section>
  )
}
