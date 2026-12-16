# Assignment 5 - Vulnerable login (SQL injection)

I made `/api/vulnerable-login` with `prisma.$queryRawUnsafe`.
The email and password are put directly into the SQL string.

Test 1: email `anna.test@example.com' --` and any password.
Result: 200, I was logged in without the password. The `--` comments out the password check.

Test 2: email `' OR '1'='1' --`.
Result: 200, all users were returned. The condition is always true.

OWASP: A05 Injection.

Fix: Prisma `findUnique` (like in /api/login) or `$queryRaw` with parameters,
plus Zod validation. The same payload on /api/login gives 400 Invalid input.

The route is only for learning and must not be deployed.
