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
    // 5.4 moved here from auth.ts, because the proxy uses only authConfig
    async jwt({ token, user }) {
      // 5.4 on login, add the id and the role to the token
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      // 5.4 make the id and the role available in the session object
      session.user.role = token.role as string;
      session.user.id = token.id as string;
      return session;
    },
  },
  providers: [],
};
