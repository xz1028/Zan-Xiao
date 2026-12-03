"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import type { Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionaries"
import type { getPosts } from "@/i18n/posts"

export function BlogList({
  locale,
  posts,
  searchable = false,
}: {
  locale: Locale
  posts: ReturnType<typeof getPosts>
  searchable?: boolean
}) {
  const d = getDictionary(locale)
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get("q") ?? "")
  const updateQuery = (value: string) => {
    setQuery(value)
    const url = new URL(location.href)
    if (value) url.searchParams.set("q", value)
    else url.searchParams.delete("q")
    history.replaceState(
      history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    )
  }
  useEffect(() => {
    const restoreQuery = () =>
      setQuery(new URLSearchParams(location.search).get("q") ?? "")
    window.addEventListener("popstate", restoreQuery)
    return () => window.removeEventListener("popstate", restoreQuery)
  }, [])
  const shown = posts.filter((p) =>
    `${p.title} ${p.description} ${p.content}`
      .toLocaleLowerCase(locale)
      .includes(query.toLocaleLowerCase(locale))
  )
  return (
    <>
      {searchable && (
        <div className="zx-search">
          <label htmlFor="note-search">{d.actions.search}</label>
          <div>
            <input
              id="note-search"
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="zx-control"
                onClick={() => updateQuery("")}
              >
                {d.actions.clear}
              </button>
            )}
          </div>
          <p role="status">
            {shown.length} {d.sections.results}
          </p>
        </div>
      )}
      {shown.length ? (
        <ul className="zx-note-list">
          {shown.map((p) => (
            <li key={p.slug}>
              <time dateTime={p.createdAt}>
                {new Intl.DateTimeFormat(locale, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  timeZone: "UTC",
                }).format(new Date(p.createdAt))}
              </time>
              <h3>
                <a href={`/${locale}/blog/${p.slug}`}>{p.title} ↗</a>
              </h3>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>{query ? d.empty.search : d.empty.text}</p>
      )}
    </>
  )
}
