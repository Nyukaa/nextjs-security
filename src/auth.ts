import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authConfig } from "@/auth.config";

// 5.3 same rules as in the login route
const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(50),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  // 5.4 JWT strategy, the session expires after 24 hours
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24,
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        // 5.3 validate the input with Zod inside authorize
        const result = loginSchema.safeParse(credentials);
        if (!result.success) return null;

        const { email, password } = result.data;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) return null;

        return { id: String(user.id), email: user.email, role: user.role };
      },
    }),
  ],
  // 5.4 the jwt and session callbacks are in auth.config.ts (the proxy needs them too)
});
