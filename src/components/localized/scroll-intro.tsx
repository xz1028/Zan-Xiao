"use client"

import { useEffect, useId, useRef } from "react"

import { scrollIntroIndex } from "./scroll-intro-position"

export interface IntroStory {
  label: string
  title: string
  text: string
}

export function ScrollIntro({
  name,
  eyebrow,
  detail,
  stories,
  scrollHint,
  children,
}: {
  name: string
  eyebrow: string
  detail: string
  stories: IntroStory[]
  scrollHint: string
  children: React.ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => {
    const element = root.current
    const sticky = element?.querySelector<HTMLElement>(".zx-intro-sticky")
    if (!element || !sticky) return
    const panels = [...element.querySelectorAll<HTMLElement>(".zx-intro-panel")]
    const controls = [
      ...element.querySelectorAll<HTMLButtonElement>(".zx-intro-step"),
    ]
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let active = -1
    const show = (index: number) => {
      if (index === active) return
      active = index
      panels.forEach((panel, i) => {
        panel.dataset.active = String(i === index)
        panel.setAttribute("aria-hidden", String(i !== index))
      })
      controls.forEach((button, i) => {
        if (i === index) button.setAttribute("aria-current", "step")
        else button.removeAttribute("aria-current")
      })
    }
    const update = () => {
      frame = 0
      if (element.dataset.enhanced !== "true") return
      const rect = element.getBoundingClientRect()
      const offset = parseFloat(getComputedStyle(sticky).top) || 0
      show(
        scrollIntroIndex(
          rect.top,
          rect.height,
          sticky.offsetHeight,
          offset,
          panels.length
        )
      )
    }
    const schedule = () => {
      if (!frame && element.dataset.enhanced === "true")
        frame = requestAnimationFrame(update)
    }
    const configure = () => {
      // A short viewport must keep the introduction in normal reading flow.
      const headerHeight =
        document.querySelector(".zx-header")?.getBoundingClientRect().height ??
        64
      element.style.setProperty("--zx-intro-top", `${headerHeight + 12}px`)
      element.dataset.enhanced = String(
        !reducedMotion.matches && window.innerHeight >= 700
      )
      if (
        element.dataset.enhanced === "true" &&
        sticky.offsetHeight + headerHeight + 24 > window.innerHeight
      ) {
        element.dataset.enhanced = "false"
      }
      active = -1
      if (element.dataset.enhanced === "true") {
        panels.forEach((panel) => (panel.dataset.active = "false"))
        element.style.setProperty(
          "--zx-intro-height",
          `${sticky.offsetHeight}px`
        )
        update()
      } else {
        panels.forEach((panel) => {
          delete panel.dataset.active
          panel.removeAttribute("aria-hidden")
        })
        controls.forEach((button) => button.removeAttribute("aria-current"))
      }
    }
    configure()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", configure)
    reducedMotion.addEventListener("change", configure)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", configure)
      reducedMotion.removeEventListener("change", configure)
      cancelAnimationFrame(frame)
    }
  }, [stories])

  const selectStory = (index: number) => {
    const element = root.current
    const sticky = element?.querySelector<HTMLElement>(".zx-intro-sticky")
    if (!element || !sticky || stories.length < 2) return
    const offset = parseFloat(getComputedStyle(sticky).top) || 0
    const start = window.scrollY + element.getBoundingClientRect().top - offset
    const distance = Math.max(0, element.offsetHeight - sticky.offsetHeight)
    window.scrollTo({
      top: start + (distance * index) / (stories.length - 1),
      behavior: "smooth",
    })
  }

  return (
    <div className="zx-scroll-intro" ref={root}>
      <div className="zx-intro-sticky zx-hero-copy">
        <p className="zx-eyebrow">{eyebrow}</p>
        <h1>{name}</h1>
        <div className="zx-intro-panels">
          {stories.map((story, i) => (
            <div className="zx-intro-panel" key={story.label} id={`${id}-${i}`}>
              <p className="zx-intro-title">{story.title}</p>
              <p className="zx-intro">{story.text}</p>
            </div>
          ))}
        </div>
        <div className="zx-intro-controls" aria-label={scrollHint}>
          {stories.map((story, i) => (
            <button
              type="button"
              className="zx-intro-step"
              key={story.label}
              aria-controls={`${id}-${i}`}
              onClick={() => selectStory(i)}
            >
              <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>{" "}
              {story.label}
            </button>
          ))}
        </div>
        <p className="zx-hero-detail">{detail}</p>
        {children}
        <p className="zx-scroll-hint">
          {scrollHint} <span aria-hidden>↓</span>
        </p>
      </div>
    </div>
  )
}
