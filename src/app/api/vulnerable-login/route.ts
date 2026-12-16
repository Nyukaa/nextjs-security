import prisma from "@/lib/prisma";

// 4.5 this route is intentionally vulnerable, for learning only. Never deploy it.
export async function POST(request: Request) {
  const { email, password } = await request.json();

  // 4.5 VULNERABLE: user input is put directly into the SQL string
  // $queryRawUnsafe does not use parameters, so the input becomes part of the SQL code
  const users = await prisma.$queryRawUnsafe(
    `SELECT id, email, role FROM "User" WHERE email = '${email}' AND password = '${password}'`,
  );

  if (!Array.isArray(users) || users.length === 0) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  return Response.json({ users });
}

// 4.5 Finding (OWASP A05 Injection):
// - The input is not validated and not parameterized, it is glued into the SQL text.
// - An attacker can change the logic of the query with ' and --.
// - Result: login without the password, and a query can return all users.
// Fix: use Prisma findUnique (as in /api/login), or $queryRaw with a template
// literal (it sends values as parameters), plus Zod validation.
