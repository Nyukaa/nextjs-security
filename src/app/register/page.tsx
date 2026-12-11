"use client"; // useActionState is a hook, so this page is a Client Component

import { useActionState } from "react";
import { registerUser } from "@/app/actions/register";

export default function RegisterPage() {
  // state holds what the Server Action returned
  const [state, formAction, isPending] = useActionState(registerUser, {});

  return (
    <form
      action={formAction}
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
      <input
        type="text"
        name="name"
        placeholder="Name"
        required
        className="rounded border border-gray-400 p-2 text-black"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-green-600 p-2 text-white disabled:opacity-50"
      >
        Register
      </button>

      {state.error && <p className="text-red-500">{state.error}</p>}
      {state.message && <p className="text-green-500">{state.message}</p>}
    </form>
  );
}
