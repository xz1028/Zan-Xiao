import type { Locale } from "@/i18n/config"
import { getContent } from "@/i18n/content"
import { getDictionary } from "@/i18n/dictionaries"
import { getDisplayedProjects } from "@/i18n/projects"
import { getPublicationGroups } from "@/i18n/publications"

import { CV } from "@/config/contact"
import { Markdown } from "@/components/markdown"
import { CONTACT } from "@/features/portfolio/data/career"

import { CollapsibleSection } from "./collapsible-section"
import { TechnicalToolkit } from "./technical-toolkit"

export function Section({
  locale,
  id,
  title,
  number,
  children,
}: {
  locale: Locale
  id: string
  title: string
  number?: string
  children: React.ReactNode
}) {
  const d = getDictionary(locale)
  return (
    <CollapsibleSection
      id={id}
      title={title}
      number={number}
      collapseLabel={d.actions.collapseSection}
      expandLabel={d.actions.expandSection}
    >
      {children}
    </CollapsibleSection>
  )
}
export function CvLink({ locale }: { locale: Locale }) {
  return (
    <a className="zx-button" href={CV.href} download={CV.filename}>
      ↓ {getDictionary(locale).actions.cv}
    </a>
  )
}
export function Directions({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  return (
    <Section
      locale={locale}
      id="research"
      title={d.sections.directions}
      number="01"
    >
      <div className="zx-direction-grid">
        {c.directions.map((item, i) => (
          <article key={item.title}>
            <span className="zx-index">{String(i + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <Tags values={item.tags} />
          </article>
        ))}
      </div>
    </Section>
  )
}
export function Tags({ values }: { values: string[] }) {
  return (
    <ul className="zx-tags">
      {values.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  )
}
export function Projects({
  locale,
  all = true,
}: {
  locale: Locale
  all?: boolean
}) {
  const d = getDictionary(locale),
    c = getContent(locale)
  return (
    <Section
      locale={locale}
      id="projects"
      title={d.sections.projects}
      number="02"
    >
      <div className="zx-projects">
        {getDisplayedProjects(c.projects, all).map((p, i) => (
          <article className="zx-project" key={p.id}>
            <div className="zx-project-meta">
              <span className="zx-index">{String(i + 1).padStart(2, "0")}</span>
              <span>{p.period}</span>
            </div>
            <h3>{p.title}</h3>
            <strong className="zx-project-role">{p.role}</strong>
            <p>{p.summary}</p>
            <Tags values={p.skills} />
            <div className="zx-project-contribution">
              <h4>{d.sections.details}</h4>
              <p className="zx-preline">
                {p.description
                  .replace(/\[(Source|源码)\]\([^)]*\)/g, "")
                  .trim()}
              </p>
            </div>
            {p.link && (
              <a
                className="zx-text-link"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {d.actions.source} ↗
              </a>
            )}
          </article>
        ))}
      </div>
      {!all && (
        <a className="zx-text-link" href={`/${locale}/career#projects`}>
          {d.sections.allProjects} ↗
        </a>
      )}
    </Section>
  )
}
export function Publications({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  return (
    <Section
      locale={locale}
      id="publications"
      title={d.sections.publications}
      number="03"
    >
      {getPublicationGroups(c.publications).map((group) => (
        <div className="zx-paper-group" key={group.status}>
          <h3 className="zx-group-title">
            {
              d.sections[
                group.status === "published"
                  ? "published"
                  : group.status === "submitted"
                    ? "submitted"
                    : "preparation"
              ]
            }{" "}
            <span className="zx-index">{group.items.length}</span>
          </h3>
          <ol className="zx-paper-list">
            {group.items.map((p, i) => (
              <li key={p.title}>
                <span className="zx-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4>
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.title} ↗
                      </a>
                    ) : (
                      p.title
                    )}
                  </h4>
                  <p>{p.authors}</p>
                  <p>
                    {p.venue}
                    {p.date && ` · ${p.date}`}
                  </p>
                  {p.note && <p>{p.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </Section>
  )
}
export function Experience({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  return (
    <Section
      locale={locale}
      id="experience"
      title={d.sections.experience}
      number="04"
    >
      <div className="zx-timeline">
        {c.experience.map((p) => (
          <article key={p.role} data-experience-kind={p.kind}>
            <div className="zx-project-meta">
              <span className="zx-experience-label">
                {p.kind === "internship"
                  ? d.sections.internshipExperience
                  : d.sections.researchExperience}
              </span>
              <span>{p.period}</span>
            </div>
            <h3>{p.role}</h3>
            <strong>{p.company}</strong>
            <p className="zx-preline">{p.description}</p>
            <Tags values={p.skills} />
          </article>
        ))}
      </div>
    </Section>
  )
}
function EducationContent({ locale }: { locale: Locale }) {
  return (
    <div className="zx-education" id="education">
      {getContent(locale).education.map((p) => (
        <article key={p.school}>
          <div className="zx-project-meta">{p.period}</div>
          <h3>{p.school}</h3>
          <strong>{p.degree}</strong>
          <div className="zx-markdown">
            <Markdown>{p.detail}</Markdown>
          </div>
        </article>
      ))}
    </div>
  )
}
export function About({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  return (
    <Section locale={locale} id="about" title={d.sections.about} number="01">
      <div className="zx-about-prose">
        {c.about.map((p, i) => (
          <div key={i}>
            <Markdown>{p}</Markdown>
          </div>
        ))}
      </div>
      <EducationContent locale={locale} />
    </Section>
  )
}
export function TechStack({ locale }: { locale: Locale }) {
  return (
    <Section
      locale={locale}
      id="skills"
      title={getDictionary(locale).sections.skills}
      number="05"
    >
      <TechnicalToolkit locale={locale} />
    </Section>
  )
}
export function Awards({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  if (!c.awards.length) return null
  const awards = c.awards.filter((p) => p.kind !== "copyright")
  const outputs = c.awards.filter((p) => p.kind === "copyright")
  return (
    <Section locale={locale} id="honours" title={d.sections.awards} number="06">
      <ul className="zx-awards">
        {awards.map((p, i) => (
          <li key={`${p.title}-${i}`}>
            <span className="zx-project-meta">{p.date}</span>
            <h3>{p.title}</h3>
            {p.detail && <p>{p.detail}</p>}
          </li>
        ))}
      </ul>
      {outputs.length > 0 && (
        <div className="zx-other-outputs">
          <h3>{d.sections.otherOutputs}</h3>
          {outputs.map((p) => (
            <div key={p.title}>
              <h4>{p.title}</h4>
              <p>{p.detail}</p>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}
export function Leadership({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    c = getContent(locale)
  if (!c.activities.length) return null
  return (
    <Section
      locale={locale}
      id="leadership"
      title={d.sections.leadership}
      number="07"
    >
      <ul className="zx-activities">
        {c.activities.map((p) => (
          <li key={p.id} data-activity-id={p.id}>
            <span className="zx-project-meta">{p.period}</span>
            <h3>{p.role}</h3>
            <p>{p.organization}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
export function Contact({ locale }: { locale: Locale }) {
  const d = getDictionary(locale)
  return (
    <Section
      locale={locale}
      id="contact"
      title={d.sections.contact}
      number="08"
    >
      <p className="zx-contact-lead">{d.sections.contactText}</p>
      <p>{d.sections.contactPlan}</p>
      <div className="zx-contact-links">
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email} ↗</a>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
          {d.actions.github} / xz1028 ↗
        </a>
        <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
          {d.sections.phone} / {CONTACT.phone}
        </a>
        <span>{d.sections.location}</span>
      </div>
      <CvLink locale={locale} />
    </Section>
  )
}
