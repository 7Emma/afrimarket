import { NextRequest } from "next/server";
import { createdResponse, errorResponse } from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import {
  normalizeEmail,
  validateEmail,
  validatePassword,
} from "@/app/lib/utils/validation";
import {
  createEmailVerificationToken,
  sendVerificationEmail,
} from "@/app/lib/services/email-verification";
import { getPrismaClient } from "@/app/lib/db";
import { findLocalUserByEmail } from "@/app/lib/services/local-auth-store";
import bcrypt from "bcryptjs";

export const runtime = "nodejs";

const REGISTER_WINDOW_MS = 10 * 60 * 1000;
const REGISTER_MAX_ATTEMPTS = 10;
const registerAttempts = new Map<string, number[]>();

const getClientKey = (request: NextRequest, email: string) => {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const realIp = request.headers.get("x-real-ip") ?? "";
  const ip =
    forwardedFor.split(",")[0]?.trim() ||
    realIp.trim() ||
    "unknown-ip";
  return `${ip}:${normalizeEmail(email)}`;
};

const isRateLimited = (key: string): boolean => {
  const now = Date.now();
  const attempts = registerAttempts.get(key) ?? [];
  const recentAttempts = attempts.filter((t) => now - t < REGISTER_WINDOW_MS);
  recentAttempts.push(now);
  registerAttempts.set(key, recentAttempts);
  return recentAttempts.length > REGISTER_MAX_ATTEMPTS;
};

// ==========================================
// POST /api/auth/register
// ==========================================

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, confirmPassword, termsAccepted } = await request.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof confirmPassword !== "string"
    ) {
      return errorResponse("Invalid registration payload", 400);
    }

    if (termsAccepted !== true) {
      return errorResponse("Vous devez accepter les conditions d'utilisation.", 400);
    }

    const normalizedEmail = normalizeEmail(email);
    const normalizedName = name.trim();

    if (!normalizedName || normalizedName.length < 2) {
      return errorResponse("Le nom complet doit contenir au moins 2 caractères.", 400);
    }

    if (!validateEmail(normalizedEmail)) {
      return errorResponse("Veuillez saisir une adresse email valide.", 400);
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return errorResponse(passwordValidation.errors[0] || "Mot de passe invalide.", 400);
    }

    if (isRateLimited(getClientKey(request, email))) {
      return errorResponse("Too many registration attempts. Please try again later.", 429);
    }

    // Vérifier que les mots de passe correspondent
    if (password !== confirmPassword) {
      return errorResponse("Passwords do not match", 400);
    }

    const prisma = getPrismaClient();
    const existingUser = prisma
      ? await prisma.user.findUnique({ where: { email: normalizedEmail } })
      : await findLocalUserByEmail(normalizedEmail);

    if (existingUser?.status === "ACTIVE") {
      return errorResponse("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = createEmailVerificationToken({
      name: normalizedName,
      email: normalizedEmail,
      passwordHash,
    });
    try {
      await sendVerificationEmail({
        email: normalizedEmail,
        name: normalizedName,
        token: verificationToken,
      });
    } catch (mailError) {
      console.error("Email service error (register):", mailError);
      return errorResponse(
        "Service email indisponible. Démarrez MailHog (SMTP 127.0.0.1:1025) puis réessayez.",
        503,
        "EMAIL_SERVICE_UNAVAILABLE"
      );
    }

    return createdResponse(
      {
        user: {
          name: normalizedName,
          email: normalizedEmail,
        },
        message: "Registration successful. Please check your email to verify your account.",
      },
      "User registered successfully"
    );
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
