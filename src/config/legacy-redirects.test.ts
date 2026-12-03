import { describe, expect, it } from "vitest"

import nextConfig from "../../next.config"

describe("personal-site redirects", () => {
  it("does not redirect visitors to another author's resources or unconfigured demos", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? []
    expect(
      redirects.some(
        ({ source }) =>
          source.startsWith("/scripts/") || source === "/wall-of-love"
      )
    ).toBe(false)
    expect(
      redirects.some(({ destination }) => destination.startsWith("http"))
    ).toBe(false)
    expect(redirects.some(({ source }) => source === "/status")).toBe(false)
    expect(redirects).toContainEqual({
      source: "/llms-full.txt",
      destination: "/llms.txt",
      permanent: true,
    })
  })
})
