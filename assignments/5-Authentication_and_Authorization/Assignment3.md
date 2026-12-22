# Assignment 3 - Auth.js setup

I installed next-auth@beta and added AUTH_SECRET to .env.local.
Files: src/auth.config.ts, src/auth.ts, src/auth.d.ts and
src/app/api/auth/[...nextauth]/route.ts.
The Credentials provider validates the input with Zod and uses bcrypt.compare.

I put the files in src/ because the project uses a src folder
(the @/ alias points to src/).

Test: I logged in with curl (csrf token, then the credentials callback).
The session cookie was created and /api/auth/session returned the user.
