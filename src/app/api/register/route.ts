import { z } from "zod";

// Rules for valid input
const registerSchema = z.object({
  email: z.email(), // must be a valid email
  password: z.string().min(8).max(50), // 8-50 characters
  name: z.string().min(2).max(40), // 2-40 characters
});

export async function POST(request: Request) {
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
