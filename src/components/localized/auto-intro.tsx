"use client"

import { useEffect, useRef, useState } from "react"

import { createIntroPlayback } from "./intro-playback"

interface IntroStory {
  label: string
  title: string
  text: string
}

export function AutoIntro({
  name,
  eyebrow,
  detail,
  stories,
  pauseLabel,
  resumeLabel,
  children,
}: {
  name: string
  eyebrow: string
  detail: string
  stories: IntroStory[]
  pauseLabel: string
  resumeLabel: string
  children: React.ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const active = useRef(0)
  const manualPause = useRef(false)
  const syncPlayback = useRef<(() => void) | null>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const element = root.current
    const content = element?.querySelector<HTMLElement>(".zx-intro-panels")
    if (!element || !content) return
    const panels = [...content.querySelectorAll<HTMLElement>(".zx-intro-panel")]
    const indicators = [
      ...element.querySelectorAll<HTMLElement>(".zx-intro-progress span"),
    ]
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = !("IntersectionObserver" in window)
    let hovered = content.matches(":hover")
    const show = (index: number) => {
      active.current = index
      panels.forEach((panel, i) => {
        panel.dataset.active = String(i === index)
        panel.setAttribute("aria-hidden", String(i !== index))
      })
      indicators.forEach(
        (indicator, i) => (indicator.dataset.active = String(i === index))
      )
    }
    const playback = createIntroPlayback({
      count: panels.length,
      initialIndex: active.current,
      onChange: show,
    })
    const sync = () => {
      const enhanced = !reducedMotion.matches && panels.length > 1
      element.dataset.enhanced = String(enhanced)
      if (enhanced) show(active.current)
      else
        panels.forEach((panel) => {
          delete panel.dataset.active
          panel.removeAttribute("aria-hidden")
        })
      const playing =
        enhanced &&
        visible &&
        !document.hidden &&
        !hovered &&
        !manualPause.current
      element.dataset.playing = String(playing)
      if (playing) playback.play()
      else playback.pause()
    }
    const enter = () => {
      hovered = true
      sync()
    }
    const leave = () => {
      hovered = false
      sync()
    }
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              visible = entries.some((entry) => entry.isIntersecting)
              sync()
            },
            { threshold: 0.15 }
          )
        : null
    observer?.observe(content)
    content.addEventListener("mouseenter", enter)
    content.addEventListener("mouseleave", leave)
    document.addEventListener("visibilitychange", sync)
    reducedMotion.addEventListener("change", sync)
    syncPlayback.current = sync
    sync()
    return () => {
      playback.dispose()
      observer?.disconnect()
      content.removeEventListener("mouseenter", enter)
      content.removeEventListener("mouseleave", leave)
      document.removeEventListener("visibilitychange", sync)
      reducedMotion.removeEventListener("change", sync)
      syncPlayback.current = null
    }
  }, [stories])

  const togglePause = () => {
    const next = !paused
    manualPause.current = next
    setPaused(next)
    syncPlayback.current?.()
  }

  return (
    <div className="zx-auto-intro" ref={root}>
      <div className="zx-hero-copy">
        <p className="zx-eyebrow">{eyebrow}</p>
        <h1>{name}</h1>
        <div className="zx-intro-panels" aria-live="off">
          {stories.map((story) => (
            <div className="zx-intro-panel" key={story.label}>
              <p className="zx-intro-title">{story.title}</p>
              <p className="zx-intro">{story.text}</p>
            </div>
          ))}
        </div>
        <div className="zx-intro-playback">
          <div className="zx-intro-progress" aria-hidden>
            {stories.map((story) => (
              <span key={story.label} />
            ))}
          </div>
          <button
            type="button"
            className="zx-intro-pause"
            onClick={togglePause}
            aria-label={paused ? resumeLabel : pauseLabel}
            title={paused ? resumeLabel : pauseLabel}
          >
            <svg
              viewBox="0 0 20 20"
              width="14"
              height="14"
              fill="currentColor"
              aria-hidden
            >
              {paused ? (
                <path d="M6 3l10 7-10 7Z" />
              ) : (
                <path d="M5 3h3v14H5Zm7 0h3v14h-3Z" />
              )}
            </svg>
          </button>
        </div>
        <p className="zx-hero-detail">{detail}</p>
        {children}
      </div>
    </div>
  )
}
