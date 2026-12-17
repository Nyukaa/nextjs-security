// 4.6 VULNERABLE version: no select, so every column is returned
// export async function GET(
//   _request: Request,
//   { params }: { params: Promise<{ id: string }> },
// ) {
//   const { id } = await params; // in Next.js 16 params is a Promise
//   const user = await prisma.user.findUnique({ where: { id: Number(id) } });
//   return Response.json({ user });
// }
import prisma from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // 3.5 all the logic is inside try/catch
  try {
    const { id } = await params;
    const userId = Number(id);

    // 4.6 the id must be a whole number
    if (!Number.isInteger(userId)) {
      return Response.json({ error: "Invalid id" }, { status: 400 });
    }

    // 4.6 select only safe fields, never the password
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, role: true },
    });

    // 4.6 handle a missing user
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json({ user });
  } catch (error) {
    // 3.5 the real error is logged only on the server
    console.error("Users route error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 4.6 Comparison:
// Before (no select): {"user":{"id":1,"email":"...","password":"...","name":"...","role":"user","createdAt":"..."}}
// After (with select): {"user":{"id":1,"email":"...","name":"...","role":"user"}}
// The password and createdAt are no longer sent to the client.
// Note: there is no authentication yet, so anyone can read any user by id
// (OWASP A01). Auth comes in chapter 5.
