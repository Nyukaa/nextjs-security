# Assignment 3. Connect Register Route to Database

Code: `src/app/api/register/route.ts`

- Checks if the email is already in use (`findUnique`), returns 409 if it is
- Saves the user with `prisma.user.create`
- Returns only safe fields (`select: id, email, name, role`), never the password
- All database logic is inside `try/catch` (real error in the server log, generic 500 for the client)
- The password is still saved as plain text, hashing comes in chapter 5

## How I tested

- New user (curl) -> 200 with the safe fields only
- Same email again -> 409 "Email already in use"
- The user is visible in Prisma Studio
