import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export { MAIN_NAV, MOBILE_NAV } from "./navigation"

// The production origin is not confirmed. Set it explicitly when deploying.
const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
).origin

export const SITE_DOMAIN = new URL(SITE_URL).hostname

export const SITE_INFO = {
  name: USER.displayName,
  url: SITE_URL,
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/xz1028/Zan-Xiao/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

/**
 * No X account yet. The `twitter.site` / `twitter.creator` metadata fields are
 * optional, so pages can keep passing this through and Next simply omits them.
 * Once `SOCIAL.x` is back on, point this at `SOCIAL.x.handle`.
 */
export const X_HANDLE: string | undefined = undefined

export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO = "xz1028/Zan-Xiao"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/xz1028/Zan-Xiao"

export const SPONSORSHIP_URL = "https://github.com/xz1028"

export const UTM_PARAMS = {
  utm_source: SITE_DOMAIN,
}
