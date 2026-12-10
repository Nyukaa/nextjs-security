declare const db: { query: (sql: string, params?: unknown[]) => Promise<unknown> };
// Assignment 5: fixed version of the route

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params; // FIX: params is a Promise in the current Next.js
  const userId = Number(id);

  // FIX: basic input validation, id must be a positive whole number
  if (!Number.isInteger(userId) || userId <= 0) {
    return Response.json({ error: "Invalid id" }, { status: 400 });
  }

  // FIX: parameterized query ($1), the value is sent separately from the SQL text
  // FIX: select only the needed columns instead of SELECT *
  const user = await db.query("SELECT id, username FROM users WHERE id = $1", [
    userId,
  ]);

  return Response.json({ user });
}