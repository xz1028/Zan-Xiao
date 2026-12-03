"use client"

import { useEffect } from "react"

export function Reveal() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (preference.matches || !("IntersectionObserver" in window)) return
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".zx-section")
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            delete (entry.target as HTMLElement).dataset.reveal
            observer.unobserve(entry.target)
          }
      },
      { threshold: 0.02 }
    )
    for (const section of sections)
      if (section.getBoundingClientRect().top > window.innerHeight) {
        section.dataset.reveal = "ready"
        observer.observe(section)
      }
    const showAll = () => {
      if (preference.matches) {
        observer.disconnect()
        sections.forEach((section) => delete section.dataset.reveal)
      }
    }
    preference.addEventListener("change", showAll)
    return () => {
      observer.disconnect()
      preference.removeEventListener("change", showAll)
      sections.forEach((section) => delete section.dataset.reveal)
    }
  }, [])
  return null
}
