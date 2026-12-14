# Assignment 1. Database Setup

Files: `prisma/schema.prisma`, `prisma.config.ts`, `prisma/migrations/`

- Installed Prisma 7 and connected it to a hosted PostgreSQL database (Prisma Postgres, created with `npx create-db`; the database name is the default `postgres`)
- Created the `User` model: id, email, password, name, role, createdAt
- Ran the migration (`npx prisma migrate dev --name init`) and generated the client
- `DATABASE_URL` is stored in `.env.local` (not in Git), `prisma.config.ts` reads it from there
- Checked the `User` table in Prisma Studio
- The generated Prisma client (`src/app/generated`) is not in Git. Run `npx prisma generate` after `npm install`.
