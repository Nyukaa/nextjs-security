import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextResponse } from "next/server";

// 5.6 proxy uses only authConfig (no database client inside)
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  // 5.6 only logged in users can open /profile
  if (!session && pathname.startsWith("/profile")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 5.6 only the role admin can open /admin
  if (pathname.startsWith("/admin")) {
    if (!session || session.user?.role !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
  }

  return NextResponse.next();
});

// 5.6 the proxy runs only for these routes
export const config = {
  matcher: ["/profile/:path*", "/admin/:path*"],
};
