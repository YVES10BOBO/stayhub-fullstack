import prisma from "../config/prisma.js";

/** Trim and lowercase so login / forgot-password match regardless of casing. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function findUserByEmail(email: string) {
  const normalized = normalizeEmail(email);
  return prisma.user.findFirst({
    where: {
      email: { equals: normalized, mode: "insensitive" }
    }
  });
}
