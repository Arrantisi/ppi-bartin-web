import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_SECTIONS = new Set(["berita", "acara"]);
const PROTECTED_SEGMENTS = new Set(["create", "update"]);

/**
 * Link yang dibagikan user yang sedang login bisa saja berisi prefix `/home`.
 * Guest yang membuka link tersebut harus diarahkan ke halaman publik yang
 * setara, bukan ke /login oleh layout protected.
 *
 * Hanya berlaku untuk daftar/detail berita & acara. Form create/update dan
 * seluruh halaman portal lain tetap diproteksi seperti biasa.
 */
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();

  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const [root, section, slug] = segments;

  if (root !== "home" || !PUBLIC_SECTIONS.has(section ?? "")) {
    return NextResponse.next();
  }

  // /home/berita/create, /home/berita/update/[slug], dll. bukan konten publik.
  if (segments.length > 3 || (slug && PROTECTED_SEGMENTS.has(slug))) {
    return NextResponse.next();
  }

  const publicPath = `/${section}${slug ? `/${slug}` : ""}`;
  const url = request.nextUrl.clone();
  url.pathname = publicPath;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/home/berita/:path*", "/home/acara/:path*"],
};
