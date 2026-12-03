import { NextResponse, type NextRequest } from "next/server"
import { isLocale, selectLocale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionaries"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split("/")[1]
  if (["/craft.md", "/bookmarks.md"].includes(pathname)) {
    const locale = selectLocale(
      request.cookies.get("zx_locale")?.value,
      request.headers.get("accept-language")
    )
    const d = getDictionary(locale)
    return new NextResponse(
      `${d.empty.missingTitle}\n\n${d.empty.missingText}\n\n${d.actions.back}: ${new URL(`/${locale}`, request.url).href}\n`,
      {
        status: 404,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex",
        },
      }
    )
  }
  if (isLocale(first)) {
    const headers = new Headers(request.headers)
    headers.set("x-zx-locale", first)
    return NextResponse.next({ request: { headers } })
  }
  const locale = selectLocale(
    request.cookies.get("zx_locale")?.value,
    request.headers.get("accept-language")
  )
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
  url.searchParams.set("zx_auto", "1")
  const response = NextResponse.redirect(url)
  response.headers.set("Vary", "Accept-Language, Cookie")
  return response
}
export const config = {
  matcher: [
    "/craft.md",
    "/bookmarks.md",
    "/zh/:path*",
    "/en/:path*",
    "/((?!api|_next|og|vcard|blog/rss|.*\\..*).*)",
  ],
}
