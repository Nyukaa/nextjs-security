import prisma from "@/lib/prisma";
import { z } from "zod";
import { checkRateLimit } from "@/lib/ratelimit";
import bcrypt from "bcryptjs"; // 5.2

// 4.4 rules for valid input, email and password are always plain strings
const loginSchema = z.object({
  email: z.email(), // must be a valid email
  password: z.string().min(8).max(50), // 8-50 characters
});

export async function POST(request: Request) {
  // 3.5 all the logic is inside try/catch
  try {
    // 4.4 the client's IP is used to count requests per client
    const ip = request.headers.get("x-forwarded-for") ?? "anonymous";

    // 4.4 rate limiting, protects from brute force password guessing
    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    // 4.4 validate the input before using it
    const body = await request.json();
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return Response.json({ error: "Invalid input" }, { status: 400 });
    }

    const { email, password } = result.data;

    // 4.4 find the user by email with Prisma (no raw SQL, no injection)
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, password: true, role: true },
    });

    // 4.4 the same generic message for wrong email and wrong password
    // (password hashing comes in chapter 5)
    // if (!user || user.password !== password) {
    //   return Response.json({ error: "Invalid credentials" }, { status: 401 });
    // }
    // 5.2 the user is not found
    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // 5.2 bcrypt.compare hashes the input and compares it with the stored hash
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }
    // 4.4 return only safe fields, never the password
    // (session management comes in chapter 5)
    return Response.json({
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    // 3.5 the real error is logged only on the server
    console.error("Login route error:", error);

    // 3.5 generic message for the client, no internal details
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
