import { afterEach, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

it("uses the published origin when no deployment URL is configured", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_URL", "")
  vi.resetModules()
  const { SITE_INFO, SITE_DOMAIN } = await import("./site")
  expect(SITE_INFO.url).toBe("https://zanxiao.top")
  expect(SITE_DOMAIN).toBe("zanxiao.top")
})

it("preserves an explicit development or preview origin", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000/zh")
  vi.resetModules()
  const { SITE_INFO, SITE_DOMAIN } = await import("./site")
  expect(SITE_INFO.url).toBe("http://localhost:3000")
  expect(SITE_DOMAIN).toBe("localhost")
})
