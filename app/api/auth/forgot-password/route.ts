import { NextRequest } from "next/server";
import { getPrismaClient } from "@/app/lib/db";
import { successResponse, errorResponse } from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import crypto from "crypto";
import { normalizeEmail } from "@/app/lib/utils/validation";
import { sendMail } from "@/app/lib/services/mailer";

export const runtime = "nodejs";

// ==========================================
// POST /api/auth/forgot-password
// ==========================================
// Génère un code de reset (6 chiffres) et envoie un email

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    const normalizedEmail = normalizeEmail(email ?? "");

    if (!normalizedEmail) {
      return errorResponse("Email is required", 400);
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
      // Ne pas révéler si l'email existe (sécurité)
      return successResponse(
        { message: "Si cet email existe, vous recevrez un code de réinitialisation" },
        "Check your email for verification code"
      );
    }

    // Génère un code aléatoire 6 chiffres
    const resetCode = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Crée/Remplace le token de reset
    await prisma.passwordReset.deleteMany({
      where: { userId: user.id },
    });

    await prisma.passwordReset.create({
      data: {
        userId: user.id,
        token: resetCode,
        expiresAt,
      },
    });

    try {
      await sendMail({
        to: normalizedEmail,
        subject: "AfriMarket - Code de réinitialisation",
        text: [
          `Bonjour ${user.name},`,
          "",
          "Voici votre code de réinitialisation:",
          `${resetCode}`,
          "",
          "Ce code expire dans 15 minutes.",
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0b1f3a;">
            <h2>Réinitialisation du mot de passe</h2>
            <p>Bonjour ${user.name},</p>
            <p>Voici votre code de réinitialisation :</p>
            <p style="font-size: 28px; font-weight: 700; letter-spacing: 0.1em;">${resetCode}</p>
            <p>Ce code expire dans 15 minutes.</p>
          </div>
        `,
      });
    } catch (mailError) {
      console.error("Email service error (forgot-password):", mailError);
      return errorResponse(
        "Service email indisponible. Démarrez MailHog (SMTP 127.0.0.1:1025) puis réessayez.",
        503,
        "EMAIL_SERVICE_UNAVAILABLE"
      );
    }

    return successResponse(
      { message: "Si cet email existe, vous recevrez un code de réinitialisation" },
      "Check your email for verification code"
    );
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
