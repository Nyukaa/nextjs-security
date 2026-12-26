import { auth } from "@/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await auth();

  // 5.6 check on the server, not only in the proxy
  if (!session?.user?.id) {
    redirect("/login");
  }

  // 5.6 only safe fields, no password
  const user = await prisma.user.findUnique({
    where: { id: Number(session.user.id) },
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto mt-10 max-w-sm p-4">
      <h1 className="mb-2 text-xl font-bold">Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
