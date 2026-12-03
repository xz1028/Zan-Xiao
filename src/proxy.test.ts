import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server"
import { NextRequest } from "next/server"
import { expect, it } from "vitest"

import { config, proxy } from "./proxy"

it("keeps localized dotted missing routes in the locale context", () => {
  expect(
    unstable_doesMiddlewareMatch({
      config,
      nextConfig: {},
      url: "/zh/missing.page",
    })
  ).toBe(true)
  expect(
    unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/ZX-CV.pdf" })
  ).toBe(false)
  const response = proxy(
    new NextRequest("http://localhost:3000/zh/missing.page")
  )
  expect(response.headers.get("x-middleware-request-x-zx-locale")).toBe("zh")
})
it("keeps root static assets out of locale redirects", () => {
  for (const url of [
    "/_next/static/app.js",
    "/favicon.svg",
    "/og/simple",
    "/vcard",
    "/blog/rss",
  ])
    expect(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url })).toBe(
      false
    )
})

it("returns a readable 404 for inactive text mirrors without touching their implementation", () => {
  for (const path of ["/craft.md", "/bookmarks.md"]) {
    expect(
      unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: path })
    ).toBe(true)
    const response = proxy(
      new NextRequest(`http://localhost:3000${path}`, {
        headers: { "accept-language": "zh-CN" },
      })
    )
    expect(response.status).toBe(404)
    expect(response.headers.get("Content-Type")).toContain("text/plain")
  }
})
