import { DownloadIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import {
  CAREER_SUMMARY,
  CONTACT,
  PUBLICATIONS,
  RA_HIGHLIGHTS,
  RESEARCH_DIRECTIONS,
} from "@/features/portfolio/data/career"

const CV_HREF = "/cv.docx"
const CV_FILENAME = "Zan_Xiao_CV.docx"

export function ResumeButton({
  size = "default",
  variant = "default",
  className,
  iconOnly = false,
}: {
  size?: "default" | "sm" | "lg" | "icon-sm"
  variant?: "default" | "outline" | "secondary"
  className?: string
  iconOnly?: boolean
}) {
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      aria-label={iconOnly ? "Download CV" : undefined}
      render={<a href={CV_HREF} download={CV_FILENAME} />}
    >
      <DownloadIcon />
      {!iconOnly && "Download CV"}
    </Button>
  )
}

export function CareerObjective() {
  const id = "career"

  return (
    <Panel id={id}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${id}`}>Career goals</a>
          <PanelTitleCopy id={id} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="space-y-5">
        <p className="text-base text-balance">{CAREER_SUMMARY.tagline}</p>

        <div>
          <h3 className="mb-2 font-heading text-lg font-medium">
            Target roles
          </h3>
          <ul className="typeset typeset-description list-disc space-y-1 pl-5">
            {CAREER_SUMMARY.targetRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted-foreground">
            {CAREER_SUMMARY.availability}
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-heading text-lg font-medium">
            Why I fit RA roles
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {RA_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border bg-background p-3"
              >
                <div className="mb-1 font-medium">{item.title}</div>
                <p className="text-sm/relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ResumeButton />
          <Button
            variant="outline"
            render={<a href={`mailto:${CONTACT.email}`} />}
          >
            <MailIcon />
            Email me
          </Button>
        </div>
      </PanelContent>
    </Panel>
  )
}

export function ResearchDirections() {
  const id = "research"

  return (
    <Panel id={id}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${id}`}>Research directions</a>
          <PanelTitleCopy id={id} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="divide-y divide-border">
        {RESEARCH_DIRECTIONS.map((item) => (
          <div key={item.title} className="py-4 first:pt-0 last:pb-0">
            <h3 className="font-medium text-balance">{item.title}</h3>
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
      </PanelContent>
    </Panel>
  )
}

export function Publications() {
  const id = "publications"

  return (
    <Panel id={id}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${id}`}>Papers and outputs</a>
          <PanelTitleCopy id={id} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="divide-y divide-border">
        {PUBLICATIONS.map((item) => (
          <div key={item.title} className="py-4 first:pt-0 last:pb-0">
            <h3 className="font-medium text-balance">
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
      </PanelContent>
    </Panel>
  )
}

export function ContactPanel() {
  const id = "contact"

  return (
    <Panel id={id}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${id}`}>Contact</a>
          <PanelTitleCopy id={id} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {CAREER_SUMMARY.contactCta}
        </p>

        <div className="grid gap-2 text-sm sm:grid-cols-2">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <MailIcon className="size-4 text-muted-foreground" />
            <span className="break-all">{CONTACT.email}</span>
          </a>
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <PhoneIcon className="size-4 text-muted-foreground" />
            <span>{CONTACT.phone}</span>
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted"
          >
            <MapPinIcon className="size-4 text-muted-foreground" />
            <span>{CONTACT.github}</span>
          </a>
          <div className="flex items-center gap-2 rounded-lg border p-3">
            <MapPinIcon className="size-4 text-muted-foreground" />
            <span>{CONTACT.location}</span>
          </div>
        </div>
      </PanelContent>
    </Panel>
  )
}
