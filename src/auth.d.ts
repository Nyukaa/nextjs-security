import { DefaultSession } from "next-auth";

declare module "next-auth" {
  // 5.3 role is added by us, so TypeScript must know about it
  interface User {
    role?: string;
  }
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }
}
