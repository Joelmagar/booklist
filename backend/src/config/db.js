import { PrismaClient } from "../generated/prisma/client.ts"; // <- exact path to generated folder
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

export const connectDB = async () => {
  await prisma.$connect();
  console.log("Database connected via Prisma");
};

export const disConnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma };
