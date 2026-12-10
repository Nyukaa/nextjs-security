# Assignment 5. Fix the vulnerability

## Problem

`${params.id}` is put directly into the SQL string (SQL injection, OWASP A05).
For example `/api/users/1 OR 1=1` changes the meaning of the query.

## Fixed code

```ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const userId = Number(id);
  // Basic input validation: id must be a positive whole number
  if (!Number.isInteger(userId) || userId <= 0) {
    return Response.json({ error: "Invalid id" }, { status: 400 });
  }

  // Parameterized query: the value is sent separately from the SQL text
  const user = await db.query("SELECT id, username FROM users WHERE id = $1", [
    userId,
  ]);

  return Response.json({ user });
}
```

## What I changed

- Input validation: `id` must be a positive whole number, otherwise the API returns 400.
- Parameterized query: `$1` placeholder and the value in a separate array.
- `params` is a Promise in the current Next.js, so I use `await params`.
- Select only `id` and `username` instead of `SELECT *`.
