import type { NextAuthConfig } from "next-auth";

// 5.3 base config, safe to import in the proxy (no database client here)
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnProfile = nextUrl.pathname.startsWith("/profile");
      if (isOnProfile) return isLoggedIn;
      return true;
    },
  },
  providers: [],
};
