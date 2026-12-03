import type { Metadata } from "next"

import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Tag } from "@/components/ui/tag"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import {
  PUBLICATIONS,
  RESEARCH_DIRECTIONS,
} from "@/features/portfolio/data/career"

const title = "Research"
const description =
  "Research directions, papers and outputs in wind power forecasting and integrated energy systems."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research" },
  openGraph: {
    url: "/research",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
}

export default function ResearchPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Home", href: "/" },
          { name: "Research", href: "/research" },
        ])}
      />

      <PageHeading>
        <PageHeadingTagline>Research</PageHeadingTagline>
        <PageHeadingTitle>
          Forecasting, reliability and applied AI.
        </PageHeadingTitle>
        <PageHeadingDescription>{description}</PageHeadingDescription>
      </PageHeading>

      <div className="h-4" />
      <div className="screen-line-bottom h-px" />

      <div className="typeset typeset-description mx-auto max-w-3xl px-4 py-8">
        <h2>Directions</h2>
        <div className="not-prose divide-y divide-border">
          {RESEARCH_DIRECTIONS.map((item) => (
            <div key={item.title} className="py-4 first:pt-0">
              <h3 className="font-heading text-lg font-medium">{item.title}</h3>
              <p className="mt-1 text-sm/relaxed text-muted-foreground">
                {item.detail}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2>Papers and outputs</h2>
        <div className="not-prose divide-y divide-border">
          {PUBLICATIONS.map((item) => (
            <div key={item.title} className="py-4 first:pt-0">
              <h3 className="leading-snug font-medium">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-from-font underline-offset-2 hover:decoration-2"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.authors} · {item.venue} · {item.date}
              </p>
              {item.note && (
                <p className="mt-1 text-sm/relaxed text-muted-foreground">
                  {item.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
