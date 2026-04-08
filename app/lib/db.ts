import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma?: PrismaClient | null };

export function getPrismaClient(): PrismaClient | null {
  if (globalForPrisma.prisma !== undefined) {
    return globalForPrisma.prisma;
  }

  try {
    globalForPrisma.prisma = new PrismaClient({});
    return globalForPrisma.prisma;
  } catch {
    globalForPrisma.prisma = null;
    return null;
  }
}

// Backward-compatible named export, lazily resolved.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    if (!client) {
      throw new Error("Prisma client is unavailable.");
    }
    return Reflect.get(client, prop, receiver);
  },
});
