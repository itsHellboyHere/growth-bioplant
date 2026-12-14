import { NextResponse } from "next/server";

// URL saaf rakhne ke liye:
//   /en/...  → English, seedha jaane do
//   /hi/...  → /...  pe redirect (Hindi ka ek hi URL rahe — SEO ke liye)
//   baaki    → andar se /hi/... dikhao (browser mein URL wahi rahega)
// *.vercel.app pe "noindex" — Google sirf asli domain index kare.
const NOINDEX_HOST = /\.vercel\.app$/i;

function withSeoHeaders(request, res) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(":")[0];
  if (NOINDEX_HOST.test(host)) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return withSeoHeaders(request, NextResponse.next());
  }

  if (pathname === "/hi" || pathname.startsWith("/hi/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/hi${pathname === "/" ? "" : pathname}`;
  return withSeoHeaders(request, NextResponse.rewrite(url));
}

export const config = {
  matcher: [
    // _next, api aur files (.png, .ico, .xml...) ko chhod ke sab
    "/((?!_next|api|.*\\..*).*)",
    // Browser khud /apple-touch-icon.png, /sw.js jaise URL maangta hai. Ye proxy ke bina
    // seedhe [lang] mein jaate (lang = "sw.js") aur layout ka notFound() Next ka
    // instant-check tod deta. Isliye top-level dot-URL bhi /hi/... pe bhejo → normal 404.
    // Next ki apni files (favicon, icon, robots, sitemap...) ko chhod do.
    "/:file((?!favicon\\.ico$|icon\\.png$|apple-icon\\.png$|opengraph-image\\.png$|robots\\.txt$|sitemap\\.xml$|manifest\\.webmanifest$)[^/]+\\.[^/]+)",
  ],
};
