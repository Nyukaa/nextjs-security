import { z } from "zod";
import prisma from "@/lib/prisma"; // 4.3
import { checkRateLimit } from "@/lib/ratelimit";
import bcrypt from "bcryptjs"; // 5.1

// 3.4 allowed origins come from .env.local (comma separated), never hardcoded
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") ?? [];

// Rules for valid input
const registerSchema = z.object({
  email: z.email(), // must be a valid email
  password: z.string().min(8).max(50), // 8-50 characters
  name: z.string().min(2).max(40), // 2-40 characters
});

// 3.4 CORS headers, only an allowed origin gets Access-Control-Allow-Origin
function getCorsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
  if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

export async function POST(request: Request) {
  // 3.5 all the logic is inside try/catch
  try {
    // 3.4 the domain that sent the request
    const origin = request.headers.get("origin");

    // 3.4: block the request if the origin is not in our allowed list
    if (origin && !allowedOrigins.includes(origin)) {
      return Response.json(
        { error: "CORS: origin not allowed" },
        { status: 403 },
      );
    }

    // the client's IP is used to count requests per client
    const ip = request.headers.get("x-forwarded-for") ?? "anonymous";

    // rate limit check goes first, before any heavier processing
    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const body = await request.json();

    // safeParse does not throw: it returns { success, data } or { success, error }
    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: "Invalid input", details: result.error.flatten() },
        { status: 400 },
      );
    }

    // result.data contains only validated values
    const { email, password, name } = result.data; // 4.3 password is needed to save the user
    console.log("New registration:", email, name); // never log the password

    // 4.3 check if the email is already in use
    const existing = await prisma.user.findUnique({
      where: { email },
    });
    if (existing) {
      return Response.json({ error: "Email already in use" }, { status: 409 });
    }
    // 5.1 hash the password with 12 salt rounds, never save it as plain text
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name }, // 5.1 save the hash
      select: { id: true, email: true, name: true, role: true },
    });
    // 4.3 save the user
    //const user = await prisma.user.create({
    //  data: { email, password, name },
    // 4.3 only return safe fields, never return the password
    //  select: { id: true, email: true, name: true, role: true },
    //});

    //  3.4 add the CORS headers to the success response
    return Response.json(
      { message: "User registered", user },
      { headers: getCorsHeaders(origin) },
    ); // 4.3 returns the saved user (safe fields)
  } catch (error) {
    // 3.5 the real error is logged only on the server
    console.error("Register route error:", error);

    // 3.5 the client gets a generic message, no stack trace or internal details
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 3.4: preflight, browsers send OPTIONS first to ask if the real request is allowed
export function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  return new Response(null, { status: 204, headers: getCorsHeaders(origin) });
}
