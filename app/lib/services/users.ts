import { getPrismaClient } from "@/app/lib/db";
import { PrismaClient } from "@prisma/client";
import { Address } from "@/types";
import { NotFoundError, ValidationError, ForbiddenError } from "@/app/lib/utils/errors";
import { validatePhone, validateZipCode } from "@/app/lib/utils/validation";

const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    if (!client) {
      throw new Error("Database connection is unavailable");
    }
    return Reflect.get(client, prop, receiver);
  },
});

// ==========================================
// USER SERVICES
// ==========================================

/**
 * Récupère le profil complet d'un utilisateur
 */
export const getUserProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      avatar: true,
      role: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      lastLogin: true,
    },
  });

  if (!user) {
    throw new NotFoundError("User");
  }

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
    avatar?: string;
  }
) => {
  if (data.phone && !validatePhone(data.phone)) {
    throw new ValidationError("Invalid phone number");
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      avatar: true,
    },
  });

  return user;
};

// ==========================================
// ADDRESS SERVICES
// ==========================================

/**
 * Récupère toutes les adresses d'un utilisateur
 */
export const getUserAddresses = async (userId: string) => {
  const addresses = await prisma.address.findMany({
    where: { userId },
    orderBy: { isDefault: "desc" },
  });

  return addresses;
};

/**
 * Récupère une adresse spécifique
 */
export const getAddressById = async (addressId: string, userId: string) => {
  const address = await prisma.address.findUnique({
    where: { id: addressId },
  });

  if (!address) {
    throw new NotFoundError("Address");
  }

  if (address.userId !== userId) {
    throw new ForbiddenError("You cannot access this address");
  }

  return address;
};

/**
 * Crée une nouvelle adresse
 */
export const createAddress = async (
  userId: string,
  data: {
    type: "SHIPPING" | "BILLING";
    label?: string;
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
    phone?: string;
    isDefault?: boolean;
  }
) => {
  // Validation
  if (!data.firstName || data.firstName.length < 2) {
    throw new ValidationError("Invalid first name");
  }

  if (!data.lastName || data.lastName.length < 2) {
    throw new ValidationError("Invalid last name");
  }

  if (!data.street || data.street.length < 5) {
    throw new ValidationError("Invalid street address");
  }

  if (!data.city || data.city.length < 2) {
    throw new ValidationError("Invalid city");
  }

  if (!validateZipCode(data.zipCode)) {
    throw new ValidationError("Invalid zip code (must be 5 digits)");
  }

  if (data.phone && !validatePhone(data.phone)) {
    throw new ValidationError("Invalid phone number");
  }

  // Si c'est la première adresse, la définir par défaut
  const existingAddresses = await prisma.address.count({
    where: { userId },
  });

  const isDefault = data.isDefault || existingAddresses === 0;

  // Si elle doit être par défaut, retirer le statut des autres
  if (isDefault) {
    await prisma.address.updateMany({
      where: { userId, isDefault: true },
      data: { isDefault: false },
    });
  }

  const address = await prisma.address.create({
    data: {
      userId,
      type: data.type,
      label: data.label,
      firstName: data.firstName,
      lastName: data.lastName,
      street: data.street,
      city: data.city,
      zipCode: data.zipCode,
      country: data.country,
      phone: data.phone,
      isDefault,
    },
  });

  return address;
};

/**
 * Met à jour une adresse
 */
export const updateAddress = async (
  addressId: string,
  userId: string,
  data: Partial<Address>
) => {
  // Vérifier l'accès
  const address = await prisma.address.findUnique({
    where: { id: addressId },
  });

  if (!address || address.userId !== userId) {
    throw new ForbiddenError("You cannot access this address");
  }

  // Validation des champs optionnels
  if (data.phone && !validatePhone(data.phone)) {
    throw new ValidationError("Invalid phone number");
  }

  if (data.zipCode && !validateZipCode(data.zipCode)) {
    throw new ValidationError("Invalid zip code");
  }

  // Si elle devient par défaut, retirer le statut des autres
  if (data.isDefault) {
    await prisma.address.updateMany({
      where: { userId, isDefault: true, NOT: { id: addressId } },
      data: { isDefault: false },
    });
  }

  const updated = await prisma.address.update({
    where: { id: addressId },
    data,
  });

  return updated;
};

/**
 * Supprime une adresse
 */
export const deleteAddress = async (addressId: string, userId: string) => {
  const address = await prisma.address.findUnique({
    where: { id: addressId },
  });

  if (!address || address.userId !== userId) {
    throw new ForbiddenError("You cannot delete this address");
  }

  // Empêcher la suppression si c'est la seule adresse
  const count = await prisma.address.count({
    where: { userId },
  });

  if (count === 1) {
    throw new ValidationError("You must have at least one address");
  }

  await prisma.address.delete({
    where: { id: addressId },
  });

  // Si c'était l'adresse par défaut, en définir une autre
  if (address.isDefault) {
    const firstAddress = await prisma.address.findFirst({
      where: { userId },
    });

    if (firstAddress) {
      await prisma.address.update({
        where: { id: firstAddress.id },
        data: { isDefault: true },
      });
    }
  }
};

/**
 * Définit une adresse par défaut
 */
export const setDefaultAddress = async (
  addressId: string,
  userId: string
) => {
  const address = await prisma.address.findUnique({
    where: { id: addressId },
  });

  if (!address || address.userId !== userId) {
    throw new ForbiddenError("You cannot access this address");
  }

  // Retirer le statut par défaut des autres
  await prisma.address.updateMany({
    where: { userId, isDefault: true },
    data: { isDefault: false },
  });

  // Définir celle-ci par défaut
  const updated = await prisma.address.update({
    where: { id: addressId },
    data: { isDefault: true },
  });

  return updated;
};

/**
 * Récupère l'adresse par défaut
 */
export const getDefaultAddress = async (userId: string) => {
  const address = await prisma.address.findFirst({
    where: {
      userId,
      isDefault: true,
    },
  });

  return address;
};

// ==========================================
// WALLET SERVICES
// ==========================================

/**
 * Récupère le portefeuille d'un utilisateur
 */
export const getUserWallet = async (userId: string) => {
  const wallet = await prisma.wallet.findUnique({
    where: { userId },
  });

  if (!wallet) {
    throw new NotFoundError("Wallet");
  }

  return wallet;
};

/**
 * Ajoute du crédit au portefeuille
 */
export const addWalletBalance = async (userId: string, amount: number) => {
  if (amount <= 0) {
    throw new ValidationError("Amount must be greater than 0");
  }

  // Récupérer ou créer le portefeuille
  let wallet = await prisma.wallet.findUnique({
    where: { userId },
  });

  if (!wallet) {
    wallet = await prisma.wallet.create({
      data: { userId, balance: 0 },
    });
  }

  // Mettre à jour le solde
  const updated = await prisma.wallet.update({
    where: { userId },
    data: {
      balance: { increment: amount },
      transactions: {
        create: {
          amount,
          type: "CREDIT",
          description: `Credit of €${amount.toFixed(2)}`,
        },
      },
    },
    include: { transactions: true },
  });

  return updated;
};

/**
 * Déduit du crédit du portefeuille
 */
export const deductWalletBalance = async (userId: string, amount: number) => {
  if (amount <= 0) {
    throw new ValidationError("Amount must be greater than 0");
  }

  const wallet = await prisma.wallet.findUnique({
    where: { userId },
  });

  if (!wallet || wallet.balance < amount) {
    throw new ValidationError("Insufficient wallet balance");
  }

  // Mettre à jour le solde
  const updated = await prisma.wallet.update({
    where: { userId },
    data: {
      balance: { decrement: amount },
      transactions: {
        create: {
          amount,
          type: "DEBIT",
          description: `Debit of €${amount.toFixed(2)}`,
        },
      },
    },
    include: { transactions: true },
  });

  return updated;
};
