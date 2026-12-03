import type { Metadata } from "next"

import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Button } from "@/components/ui/button"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"
import { ResumeButton } from "@/features/portfolio/components/career-panels"
import {
  CAREER_SUMMARY,
  CONTACT,
  RA_HIGHLIGHTS,
} from "@/features/portfolio/data/career"

const title = "Career goals"
const description =
  "Research assistant and engineering roles in power systems, renewable energy and applied AI."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/career" },
  openGraph: {
    url: "/career",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
}

export default function CareerPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Home", href: "/" },
          { name: "Career goals", href: "/career" },
        ])}
      />

      <PageHeading>
        <PageHeadingTagline>Career goals</PageHeadingTagline>
        <PageHeadingTitle>
          Looking for the right research role.
        </PageHeadingTitle>
        <PageHeadingDescription>{description}</PageHeadingDescription>
      </PageHeading>

      <div className="h-4" />
      <div className="screen-line-bottom h-px" />

      <div className="typeset typeset-description mx-auto max-w-3xl px-4 py-8">
        <p>{CAREER_SUMMARY.tagline}</p>

        <h2>Target roles</h2>
        <ul className="list-disc pl-5">
          {CAREER_SUMMARY.targetRoles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <p>{CAREER_SUMMARY.availability}</p>

        <h2>Why I fit RA roles</h2>
        <div className="not-prose grid gap-3 sm:grid-cols-2">
          {RA_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="rounded-lg border p-3">
              <div className="mb-1 font-medium">{item.title}</div>
              <p className="text-sm/relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="not-prose mt-6 flex flex-wrap gap-2">
          <ResumeButton size="lg" />
          <Button
            size="lg"
            variant="outline"
            render={<a href={`mailto:${CONTACT.email}`} />}
          >
            Email me
          </Button>
        </div>
      </div>
    </>
  )
}
