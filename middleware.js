import { NextResponse } from "next/server";
import API from "@/api";

export async function middleware(req) {
  const { pathname, origin } = req.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/img") ||
    pathname.startsWith("/mock") ||
    pathname.startsWith("/vrm") ||
    pathname.startsWith("/vrma") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/_next")
  ) {
    return NextResponse.next();
  }

  // Allow OAuth callback page without authentication
  if (pathname === "/auth/callback") {
    return NextResponse.next();
  }

  const accessToken = req.cookies.get("accessToken")?.value;
  const { data, error } = await API.authMeProxied(origin, accessToken);

  if (error && pathname !== "/auth") {
    const url = req.nextUrl.clone();
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  if (data && pathname === "/auth") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
