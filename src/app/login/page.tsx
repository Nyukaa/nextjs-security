"use client";

import { useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);

    // 4.4 call the login API route
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
    } else {
      setSuccess(true);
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
      {success && <p className="text-green-500">Logged in successfully!</p>}
    </form>
  );
}
