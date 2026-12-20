import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { BLOG_HTML_LANG } from "@/data/blog/ui";
import { VISITOR_GEO_COOKIE, readVisitorCountry } from "@/lib/visitorCountry";

function blogHtmlLang(pathname: string): string | null {
  if (pathname === "/blog" || pathname === "/blog/") return "en";
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!match) return null;
  return BLOG_HTML_LANG[match[1]] ?? "en";
}

const APEX_HOST = "thedatecompass.com";
const WWW_HOST = "www.thedatecompass.com";

function forceHttpsWww(request: NextRequest): NextResponse | null {
  const host = (request.headers.get("host") ?? request.nextUrl.host)
    .split(":")[0]
    .toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host === "::1" ||
    host.endsWith(".local")
  ) {
    return null;
  }

  const proto = (
    request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "")
  ).toLowerCase();

  const needsHttps = proto === "http";
  const needsWww = host === APEX_HOST;
  if (!needsHttps && !needsWww) return null;

  const url = request.nextUrl.clone();
  url.protocol = "https:";
  if (needsWww) url.host = WWW_HOST;
  return NextResponse.redirect(url, 301);
}

/**
 * Force https/www. The homepage, /creators and /streaming HTML is the same
 * for every visitor; the visitor country is passed to client-side picks and
 * CTAs through a cookie.
 */
export function middleware(request: NextRequest) {
  const httpsWww = forceHttpsWww(request);
  if (httpsWww) return httpsWww;

  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  const htmlLang = blogHtmlLang(pathname);
  if (htmlLang) {
    requestHeaders.set("x-tdc-html-lang", htmlLang);
  }
  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  if (
    pathname === "/" ||
    pathname === "/creators" ||
    pathname.startsWith("/creators/") ||
    pathname === "/streaming" ||
    pathname.startsWith("/streaming/")
  ) {
    const country = readVisitorCountry(request.headers.get("x-vercel-ip-country"));
    response.cookies.set(VISITOR_GEO_COOKIE, country, {
      path: "/",
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: [
    "/",
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
