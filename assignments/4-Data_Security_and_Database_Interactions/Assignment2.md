# Assignment 2. Prisma Client

File: `src/lib/prisma.ts`

- One reusable Prisma client, exported as the default export
- Uses the `@prisma/adapter-pg` driver adapter, the connection string comes from `DATABASE_URL` (in `.env.local`)
- Global object pattern: in development the client is saved in `global`, so hot reloads do not create many clients and many database connections
