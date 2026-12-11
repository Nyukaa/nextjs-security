"use server"; // this file runs only on the server

import { z } from "zod";

// same rules as in the API route
const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(50),
  name: z.string().min(2).max(40),
});

// the first argument is the previous state, required by useActionState
export async function registerUser(
  _prevState: { error?: string; message?: string },
  formData: FormData,
): Promise<{ error?: string; message?: string }> {
  // take each field from the form and validate it with Zod
  const result = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    name: formData.get("name"),
  });

  if (!result.success) {
    return { error: "Invalid input" };
  }

  const { email, name } = result.data;
  console.log("New registration:", email, name); // never log the password
  return { message: "User registered successfully" };
}
