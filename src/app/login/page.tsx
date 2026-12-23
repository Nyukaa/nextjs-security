"use client";

import { signIn } from "next-auth/react"; // 5.5
import { useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    // 4.4 call the login API route
    // 5.5 now Auth.js signIn is used instead of fetch("/api/login")
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    if (result?.error) {
      // 5.5 one generic message for wrong email or password
      setError("Invalid credentials");
    } else {
      // 5.5 after a successful login go to the profile
      window.location.href = "/profile";
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 flex max-w-sm flex-col gap-3 p-4"
    >
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="rounded border border-gray-400 p-2 text-black"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        required
        className="rounded border border-gray-400 p-2 text-black"
      />
      <button type="submit" className="rounded bg-green-600 p-2 text-white">
        Login
      </button>

      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}
