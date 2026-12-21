# Assignment 1 - Password hashing

I installed bcryptjs and changed /api/register to hash the password
with bcrypt.hash(password, 12) before saving it.

I registered a new user and checked Prisma Studio.
The password column now has a hash that starts with $2b$12$, not plain text.

OWASP: A04 Cryptographic Failures.
Old users with plain text passwords can not log in anymore, I register new ones.
