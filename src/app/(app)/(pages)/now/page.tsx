import type { Metadata } from "next"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Markdown } from "@/components/markdown"
import {
  PageHeading,
  PageHeadingDescription,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/page-heading"

const title = "Now"
const description = "What Zan Xiao is working on right now."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/now",
  },
  openGraph: {
    url: "/now",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
}

// 更新这个页面时，同步改这里的日子。
const LAST_UPDATED = "2026-12-14"

const content = `## Right now

### Research

I am a research assistant on two projects at Changsha University of Science and Technology: operational reliability assessment of integrated energy systems under freezing conditions, and source-load analysis with load forecasting for green power parks. The work combines MATLAB/Simulink models, Python data processing and Monte Carlo simulation.

### Applications

Two recent projects explore practical LLM applications: a [resume–job matching workbench](https://github.com/xz1028/resume-mass-apply) built with FastAPI, Vue 3 and LangGraph, and a [natural-language task agent](https://github.com/xz1028/todo-agent-xiaoming) built with React, TypeScript, Express and Function Calling.

### Writing and applications

A first-author paper from the wind power forecasting work was published at ACPEE 2026, and the extended manuscript has been revised and resubmitted to Electric Power Systems Research. I am also organising my project work and preparing for the next stage after graduation in 2027.

## Tools I keep coming back to

- Python with PyTorch, NumPy and Pandas for modelling and data work.
- MATLAB/Simulink, PSASP and AutoCAD for power-system engineering.
- FastAPI, Vue 3, React, TypeScript and SQLite for software projects.
- LangGraph and structured-output validation for LLM applications.

## Recently

- 2026-11: finished two LLM application projects and passed 203 automated tests on the matching workbench.
- 2026-04: presented at ACPEE 2026 in Macao.
- 2026-01: started research on integrated energy system reliability.
`

export default function NowPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Now",
            href: "/now",
          },
        ])}
      />

      <div>
        <PageHeading>
          <PageHeadingTagline>Now</PageHeadingTagline>
          <PageHeadingTitle>What I&apos;m working on.</PageHeadingTitle>
          <PageHeadingDescription>
            Updated {LAST_UPDATED}.
          </PageHeadingDescription>
        </PageHeading>

        <div className="h-4" />

        <div className="screen-line-bottom h-px" />

        <div className="typeset typeset-description mx-auto max-w-3xl px-4 py-8">
          <Markdown>{content}</Markdown>
        </div>
      </div>
    </>
  )
}
