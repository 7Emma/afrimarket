import crypto from "crypto";
import { normalizeEmail } from "@/app/lib/utils/validation";
import { sendMail } from "@/app/lib/services/mailer";

type VerificationPayload = {
  name: string;
  email: string;
  passwordHash: string;
  exp: number;
};

const TOKEN_EXPIRATION_SECONDS = 24 * 60 * 60;

const getVerificationSecret = () => {
  return (
    process.env.EMAIL_VERIFICATION_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    "afrimarket-dev-email-secret"
  );
};

const getAppBaseUrl = () => {
  return process.env.APP_BASE_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
};

const signPayload = (payloadB64: string) => {
  return crypto
    .createHmac("sha256", getVerificationSecret())
    .update(payloadB64)
    .digest("base64url");
};

export const createEmailVerificationToken = (params: {
  name: string;
  email: string;
  passwordHash: string;
}) => {
  const payload: VerificationPayload = {
    name: params.name.trim(),
    email: normalizeEmail(params.email),
    passwordHash: params.passwordHash,
    exp: Math.floor(Date.now() / 1000) + TOKEN_EXPIRATION_SECONDS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
};

export const verifyEmailVerificationToken = (token: string) => {
  const [payloadB64, signature] = token.split(".");

  if (!payloadB64 || !signature) {
    return { valid: false as const, error: "invalid_token_format" };
  }

  const expectedSignature = signPayload(payloadB64);
  const validSignature =
    signature.length === expectedSignature.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));

  if (!validSignature) {
    return { valid: false as const, error: "invalid_signature" };
  }

  let payload: VerificationPayload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return { valid: false as const, error: "invalid_payload" };
  }

  if (!payload.email || !payload.exp) {
    return { valid: false as const, error: "invalid_payload" };
  }

  if (!payload.name || !payload.passwordHash) {
    return { valid: false as const, error: "invalid_payload" };
  }

  if (Math.floor(Date.now() / 1000) > payload.exp) {
    return { valid: false as const, error: "expired_token" };
  }

  return {
    valid: true as const,
    name: payload.name.trim(),
    email: normalizeEmail(payload.email),
    passwordHash: payload.passwordHash,
  };
};

export const sendVerificationEmail = async (params: {
  email: string;
  name: string;
  token: string;
}) => {
  const verificationUrl = `${getAppBaseUrl()}/verify-email?token=${encodeURIComponent(params.token)}`;

  await sendMail({
    to: params.email,
    subject: "AfriMarket - Vérifiez votre adresse email",
    text: [
      `Bonjour ${params.name},`,
      "",
      "Merci pour votre inscription sur AfriMarket.",
      `Cliquez sur ce lien pour vérifier votre compte : ${verificationUrl}`,
      "",
      "Ce lien expire dans 24 heures.",
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0b1f3a;">
        <h2 style="margin-bottom: 12px;">Vérifiez votre adresse email</h2>
        <p>Bonjour ${params.name},</p>
        <p>Merci pour votre inscription sur AfriMarket.</p>
        <p>
          <a href="${verificationUrl}" style="display:inline-block;padding:10px 14px;border-radius:8px;background:#1A73E8;color:#fff;text-decoration:none;">
            Vérifier mon compte
          </a>
        </p>
        <p>Ou copiez ce lien: <br /><a href="${verificationUrl}">${verificationUrl}</a></p>
        <p>Ce lien expire dans 24 heures.</p>
      </div>
    `,
  });
};
