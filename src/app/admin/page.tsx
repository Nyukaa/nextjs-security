import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export default async function AdminPage() {
  const session = await auth();

  // 5.6 double check on the server, never rely only on the proxy
  if (!session || session.user.role !== "admin") {
    return <p>Unauthorized</p>;
  }

  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });

  return (
    <div className="mx-auto mt-10 max-w-sm p-4">
      <h1 className="mb-2 text-xl font-bold">Admin Panel</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.email} - {user.role}
          </li>
        ))}
      </ul>
    </div>
  );
}
