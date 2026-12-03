import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "xz1028",
    href: "https://github.com/xz1028",
    sameAs: true,
  },
  // x: {
  //   title: "X",
  //   handle: "@xz1028",
  //   href: "https://x.com/xz1028",
  //   sameAs: true,
  // },
  // linkedin: {
  //   title: "LinkedIn",
  //   handle: "zan-xiao",
  //   href: "https://linkedin.com/in/zan-xiao",
  //   sameAs: true,
  // },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
