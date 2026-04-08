import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

// ==========================================
// AUTH MIDDLEWARE
// ==========================================

const JWT_SECRET = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || "your-secret-key"
);

export interface AuthRequest extends NextRequest {
  user?: {
    id: string;
    email: string;
    name: string;
    role: "USER" | "ADMIN" | "PHARMACIST" | "MANAGER" | "DELIVERY";
  };
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "USER" | "ADMIN" | "PHARMACIST" | "MANAGER" | "DELIVERY";
}

const AUTH_ROLES = ["USER", "ADMIN", "PHARMACIST", "MANAGER", "DELIVERY"] as const;
type AuthRole = (typeof AUTH_ROLES)[number];

/**
 * Middleware de vérification du JWT
 */
export async function verifyAuth(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return {
        success: false,
        status: 401,
        message: "Missing authorization token",
      };
    }

    const verified = await jwtVerify(token, JWT_SECRET);
    const payload = verified.payload as Record<string, unknown>;
    const role = payload.role;

    if (
      typeof payload.id !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      typeof role !== "string" ||
      !AUTH_ROLES.includes(role as AuthRole)
    ) {
      return {
        success: false,
        status: 401,
        message: "Invalid token payload",
      };
    }

    return {
      success: true,
      user: {
        id: payload.id,
        email: payload.email,
        name: payload.name,
        role: role as AuthRole,
      },
    };
  } catch {
    return {
      success: false,
      status: 401,
      message: "Invalid or expired token",
    };
  }
}

export interface AuthResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
  status?: number;
}

export type AuthResponse = AuthResult | NextResponse;

/**
 * Middleware pour vérifier l'authentification
 */
export async function withAuth(
  request: NextRequest,
  requiredRole?: "ADMIN" | "PHARMACIST"
): Promise<AuthResult> {
  const auth = await verifyAuth(request);

  if (!auth.success) {
    return {
      success: false,
      error: auth.message,
      status: auth.status || 401,
    };
  }

  // Vérifier le rôle si requis
  if (requiredRole && auth.user?.role !== requiredRole) {
    return {
      success: false,
      error: "Insufficient permissions",
      status: 403,
    };
  }

  return { success: true, user: auth.user };
}

/**
 * Crée un JWT token (à utiliser après une authentification réussie)
 */
export async function createJWT() {
  try {
    // NOTE: jose n'est pas inclus par défaut dans Next.js
    // Tu peux utiliser jsonwebtoken à la place si besoin
    return {
      token: "jwt_token_string",
      expiresIn: 86400, // 24 heures
    };
  } catch {
    throw new Error("Failed to create token");
  }
}

/**
 * Récupère l'utilisateur depuis le token
 */
export function getUserFromRequest(request: NextRequest) {
  // À implémenter avec ton système d'authentification (NextAuth, JWT, etc.)
  const userId = request.headers.get("x-user-id");
  return userId;
}
