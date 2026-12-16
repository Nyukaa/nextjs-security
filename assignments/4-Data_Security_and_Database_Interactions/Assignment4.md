# Assignment 4. Login Route

Files: `src/app/api/login/route.ts` and `src/app/login/page.tsx`

- Input is validated with Zod (email and password are plain strings)
- Rate limiting on the route (429 when the limit is exceeded)
- The user is found by email with Prisma (`findUnique`)
- The same generic message "Invalid credentials" (401) for wrong email and wrong password
- On success only safe fields are returned (id, email, role), never the password
- The login page (`/login`) calls the API route with `fetch`
- Password hashing and sessions come in chapter 5 (the password is still compared as plain text)

## How I tested

- Registered user, correct password -> "Logged in successfully!" (200, safe fields only)
- Wrong password -> "Invalid credentials" (401)
- Email that does not exist -> the same "Invalid credentials" (401)
