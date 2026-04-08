import { getPrismaClient } from "@/app/lib/db";
import bcrypt from "bcryptjs";
import { 
  ValidationError, 
  UnauthorizedError, 
  ConflictError 
} from "@/app/lib/utils/errors";
import {
  validateEmail,
  validatePassword,
  normalizeEmail
} from "@/app/lib/utils/validation";
import {
  createLocalUser,
  findLocalUserByEmail,
  updateLocalUserById,
} from "@/app/lib/services/local-auth-store";

// ==========================================
// AUTH SERVICES
// ==========================================

/**
 * Enregistre un nouvel utilisateur
 */
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const normalizedEmail = normalizeEmail(data.email);
  const normalizedName = data.name.trim();

  // Validation
  if (!normalizedName || normalizedName.length < 2) {
    throw new ValidationError("Invalid name");
  }

  if (!validateEmail(normalizedEmail)) {
    throw new ValidationError("Invalid email format");
  }

  const { valid, errors } = validatePassword(data.password);
  if (!valid) {
    throw new ValidationError(errors.join(", "));
  }

  const prisma = getPrismaClient();
  const existing = prisma
    ? await prisma.user.findUnique({ where: { email: normalizedEmail } })
    : await findLocalUserByEmail(normalizedEmail);

  if (existing) {
    throw new ConflictError("Email already registered");
  }

  // Hash du mot de passe
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = prisma
    ? await prisma.user.create({
        data: {
          name: normalizedName,
          email: normalizedEmail,
          password: hashedPassword,
          role: "USER",
          status: "INACTIVE",
        },
      })
    : await createLocalUser({
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword,
        status: "INACTIVE",
      });

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
};

/**
 * Authentifie un utilisateur
 */
export const loginUser = async (email: string, password: string) => {
  const normalizedEmail = normalizeEmail(email);

  // Validation
  if (!validateEmail(normalizedEmail)) {
    throw new ValidationError("Invalid email format");
  }

  if (!password) {
    throw new ValidationError("Password is required");
  }

  const prisma = getPrismaClient();
  const user = prisma
    ? await prisma.user.findUnique({ where: { email: normalizedEmail } })
    : await findLocalUserByEmail(normalizedEmail);

  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  // Vérifier le mot de passe
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid email or password");
  }

  // Vérifier le statut
  if (user.status !== "ACTIVE") {
    throw new UnauthorizedError("Account is not active");
  }

  if (prisma) {
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });
  } else {
    await updateLocalUserById(user.id, { lastLogin: new Date().toISOString() });
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
};

/**
 * Change le mot de passe d'un utilisateur
 */
export const changePassword = async (
  userId: string,
  oldPassword: string,
  newPassword: string
) => {
  const prisma = getPrismaClient();
  let user = null;
  if (prisma) {
    user = await prisma.user.findUnique({
      where: { id: userId },
    });
  }

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  // Vérifier l'ancien mot de passe
  const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);

  if (!isOldPasswordValid) {
    throw new UnauthorizedError("Old password is incorrect");
  }

  // Valider le nouveau mot de passe
  const { valid, errors } = validatePassword(newPassword);
  if (!valid) {
    throw new ValidationError(errors.join(", "));
  }

  // Hash et mise à jour
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  if (prisma) {
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  } else {
    const updated = await updateLocalUserById(userId, { password: hashedPassword });
    if (!updated) {
      throw new UnauthorizedError("User not found");
    }
  }
};

/**
 * Réinitialise le mot de passe
 */
export const resetPassword = async (email: string, newPassword: string) => {
  const normalizedEmail = normalizeEmail(email);
  const prisma = getPrismaClient();
  const user = prisma
    ? await prisma.user.findUnique({ where: { email: normalizedEmail } })
    : await findLocalUserByEmail(normalizedEmail);

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  // Valider le nouveau mot de passe
  const { valid, errors } = validatePassword(newPassword);
  if (!valid) {
    throw new ValidationError(errors.join(", "));
  }

  // Hash et mise à jour
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  if (prisma) {
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });
  } else {
    await updateLocalUserById(user.id, { password: hashedPassword });
  }
};

/**
 * Récupère un utilisateur par ID
 */
export const getUserById = async (id: string) => {
  const prisma = getPrismaClient();
  if (!prisma) return null;

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      role: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
};

/**
 * Met à jour le profil d'un utilisateur
 */
export const updateUserProfile = async (
  userId: string,
  data: {
    name?: string;
    phone?: string;
  }
) => {
  const prisma = getPrismaClient();
  if (!prisma) {
    throw new ValidationError("Profile update requires database connection");
  }
  const user = await prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      role: true,
      status: true,
    },
  });

  return user;
};
