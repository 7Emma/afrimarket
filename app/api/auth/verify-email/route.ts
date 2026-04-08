import { NextRequest } from "next/server";
import { getPrismaClient } from "@/app/lib/db";
import { errorResponse, successResponse } from "@/app/lib/utils/response";
import { verifyEmailVerificationToken } from "@/app/lib/services/email-verification";
import {
  createLocalUser,
  findLocalUserByEmail,
  updateLocalUserById,
} from "@/app/lib/services/local-auth-store";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const { token } = await request.json();

  if (!token || typeof token !== "string") {
    return errorResponse("Token de vérification manquant.", 400);
  }

  const verification = verifyEmailVerificationToken(token);
  if (!verification.valid) {
    return errorResponse("Lien de vérification invalide ou expiré.", 400);
  }

  const prisma = getPrismaClient();
  const user = prisma
    ? await prisma.user.findUnique({ where: { email: verification.email } })
    : await findLocalUserByEmail(verification.email);

  if (user?.status === "ACTIVE") {
    return successResponse(
      { verified: true, alreadyVerified: true },
      "Ce compte est déjà vérifié."
    );
  }

  if (user) {
    if (prisma) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          name: verification.name,
          password: verification.passwordHash,
          status: "ACTIVE",
        },
      });
    } else {
      await updateLocalUserById(user.id, {
        name: verification.name,
        password: verification.passwordHash,
        status: "ACTIVE",
      });
    }
  } else {
    if (prisma) {
      await prisma.user.create({
        data: {
          name: verification.name,
          email: verification.email,
          password: verification.passwordHash,
          role: "USER",
          status: "ACTIVE",
        },
      });
    } else {
      await createLocalUser({
        name: verification.name,
        email: verification.email,
        password: verification.passwordHash,
      });
    }
  }

  return successResponse(
    { verified: true, alreadyVerified: false },
    "Votre email a été vérifié avec succès."
  );
}
