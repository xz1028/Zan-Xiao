import { NextResponse, type NextRequest } from "next/server"
import { isLocale, selectLocale } from "@/i18n/config"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split("/")[1]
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
    "/zh/:path*",
    "/en/:path*",
    "/((?!api|_next|og|vcard|blog/rss|.*\\..*).*)",
  ],
}
