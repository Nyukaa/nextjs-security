import { z } from "zod";
import { checkRateLimit } from "@/lib/ratelimit";

// Rules for valid input
const registerSchema = z.object({
  email: z.email(), // must be a valid email
  password: z.string().min(8).max(50), // 8-50 characters
  name: z.string().min(2).max(40), // 2-40 characters
});

export async function POST(request: Request) {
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
  const { email, name } = result.data;
  console.log("New registration:", email, name); // never log the password

  return Response.json({ message: "User registered" });
}
