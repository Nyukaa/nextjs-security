import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// store the client on the global object, so it survives hot reloads in development
const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

// the driver adapter connects Prisma Client to PostgreSQL
// the connection string is a secret, it comes from .env.local (never hardcoded)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// reuse the existing client if there is one, otherwise create a new one
const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

// in development save the client in global, so only one instance is created
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
