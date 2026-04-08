import { NextRequest } from "next/server";
import { getPrismaClient } from "@/app/lib/db";
import { successResponse, errorResponse } from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import bcrypt from "bcryptjs";
import { normalizeEmail, validatePassword } from "@/app/lib/utils/validation";

// ==========================================
// POST /api/auth/reset-password
// ==========================================
// Vérifie le code et réinitialise le mot de passe

export async function POST(request: NextRequest) {
  try {
    const { email, code, newPassword } = await request.json();
    const normalizedEmail = normalizeEmail(email ?? "");

    if (!normalizedEmail || !code || !newPassword) {
      return errorResponse("Email, code, and password are required", 400);
    }

    const prisma = getPrismaClient();
    if (!prisma) {
      return errorResponse("Database service unavailable", 500);
    }

    // Cherche l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return errorResponse("User not found", 404);
    }

    // Cherche le token de reset valide
    const resetToken = await prisma.passwordReset.findFirst({
      where: {
        userId: user.id,
        token: code.toString(),
        expiresAt: { gt: new Date() }, // Pas expiré
      },
    });

    if (!resetToken) {
      return errorResponse("Invalid or expired verification code", 400);
    }

    // Valide le nouveau mot de passe
    const { valid, errors } = validatePassword(newPassword);
    if (!valid) {
      return errorResponse(errors.join(", "), 400);
    }

    // Hash et mise à jour
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Supprime le token utilisé
    await prisma.passwordReset.delete({
      where: { id: resetToken.id },
    });

    return successResponse(
      { message: "Password reset successfully" },
      "Password updated. You can now login."
    );
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
