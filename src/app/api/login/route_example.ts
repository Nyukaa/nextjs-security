import { z } from "zod";
import { checkRateLimit } from "@/lib/ratelimit";

// db is not part of this project, it is only declared so the file compiles
declare const db: {
  query: (sql: string, params?: unknown[]) => Promise<unknown>;
};

// Fix 3.4: allowed origins come from .env.local, never hardcoded
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") ?? [];

// Fix 3.1: rules for valid input (Zod)
const loginSchema = z.object({
  email: z.email(), // must be a valid email
  password: z.string().min(1).max(50), // not empty, not too long
});

export async function POST(request: Request) {
  // Fix 3.5: all the logic is inside try/catch
  try {
    // Fix 3.4: block requests from origins that are not in the allowed list
    const origin = request.headers.get("origin");
    if (origin && !allowedOrigins.includes(origin)) {
      return Response.json(
        { error: "CORS: origin not allowed" },
        { status: 403 },
      );
    }

    // Fix 3.2: rate limiting, protects from brute force password guessing
    const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    // Fix 3.1: validate the input before using it
    const body = await request.json();
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return Response.json({ error: "Invalid input" }, { status: 400 });
    }
    const { email, password } = result.data;

    // Fix 2.5: parameterized query ($1, $2), the values are sent separately from the SQL text
    // Fix 3.3: select only the needed columns, no SELECT * (never return more data than necessary)
    // (password hashing is covered in chapter 5)
    const user = await db.query(
      "SELECT id, email FROM users WHERE email = $1 AND password = $2",
      [email, password],
    );

    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return Response.json({ user });
  } catch (error) {
    // Fix 3.5: the real error is logged only on the server
    console.error("Login route error:", error);

    // Fix 3.5: generic message for the client, no stack trace or internal details
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
