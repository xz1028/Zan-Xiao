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
import { CAREER_SUMMARY, CONTACT } from "@/features/portfolio/data/career"

const title = "Contact"
const description =
  "How to reach Zan Xiao about research assistant and engineering roles."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
}

export default function ContactPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <PageHeading>
        <PageHeadingTagline>Contact</PageHeadingTagline>
        <PageHeadingTitle>Let&apos;s talk about the role.</PageHeadingTitle>
        <PageHeadingDescription>{description}</PageHeadingDescription>
      </PageHeading>

      <div className="h-4" />
      <div className="screen-line-bottom h-px" />

      <div className="typeset typeset-description mx-auto max-w-3xl px-4 py-8">
        <p>{CAREER_SUMMARY.contactCta}</p>

        <div className="not-prose grid gap-2 sm:grid-cols-2">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <span className="text-sm text-muted-foreground">Email</span>
            <span className="text-sm break-all">{CONTACT.email}</span>
          </a>
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <span className="text-sm text-muted-foreground">Phone</span>
            <span className="text-sm">{CONTACT.phone}</span>
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <span className="text-sm text-muted-foreground">GitHub</span>
            <span className="text-sm break-all">{CONTACT.github}</span>
          </a>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <span className="text-sm text-muted-foreground">Location</span>
            <span className="text-sm">{CONTACT.location}</span>
          </div>
        </div>

        <div className="not-prose mt-6 flex flex-wrap gap-2">
          <ResumeButton size="lg" />
          <Button
            size="lg"
            variant="outline"
            render={<a href={`mailto:${CONTACT.email}`} />}
          >
            Send an email
          </Button>
        </div>
      </div>
    </>
  )
}
