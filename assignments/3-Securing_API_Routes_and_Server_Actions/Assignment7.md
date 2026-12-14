# Assignment 7. Secure a broken route

Code: `src/app/api/login/route_example.ts`

## Fixes

- Parameterized query (`$1`, `$2`) instead of building SQL with `${...}` (SQL injection)
- Input validation with Zod
- Rate limiting against brute force
- Origin check from `ALLOWED_ORIGINS` (403 for other origins)
- Only the needed columns are selected (no `SELECT *`), the password is not returned
- Status 401 when the credentials are wrong
- `try/catch`, real error only in the server log, generic 500 for the client
