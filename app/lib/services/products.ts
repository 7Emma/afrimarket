import { getPrismaClient } from "@/app/lib/db";
import { Prisma, PrismaClient } from "@prisma/client";
import { Product, ProductFilters } from "@/types";
import { NotFoundError, ValidationError } from "@/app/lib/utils/errors";
import { validateProductName, validatePrice, validateSKU } from "@/app/lib/utils/validation";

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
// PRODUCT SERVICES
// ==========================================

/**
 * Récupère tous les produits avec filtres et pagination
 */
export const getProducts = async (filters: ProductFilters = {}) => {
  const {
    category,
    minPrice,
    maxPrice,
    search,
    inStock,
    page = 1,
    limit = 12,
  } = filters;

  const skip = (page - 1) * limit;

  const where: Prisma.ProductWhereInput = {};

  if (category) {
    where.categoryId = category;
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { activeIngredient: { contains: search, mode: "insensitive" } },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) where.price.gte = minPrice;
    if (maxPrice !== undefined) where.price.lte = maxPrice;
  }

  if (inStock) {
    where.stock = { gt: 0 };
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Récupère un produit par ID
 */
export const getProductById = async (id: string): Promise<Product> => {
  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    throw new NotFoundError("Product");
  }

  return product as unknown as Product;
};

/**
 * Récupère un produit par SKU
 */
export const getProductBySKU = async (sku: string): Promise<Product> => {
  const product = await prisma.product.findUnique({
    where: { sku },
  });

  if (!product) {
    throw new NotFoundError("Product");
  }

  return product as unknown as Product;
};

/**
 * Crée un nouveau produit
 */
export const createProduct = async (data: {
  sku: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  stock: number;
  dosage?: string;
  form?: string;
  activeIngredient?: string;
  manufacturer?: string;
  requiresRx?: boolean;
  image?: string;
}) => {
  // Validation
  if (!validateSKU(data.sku)) {
    throw new ValidationError("Invalid SKU format");
  }

  if (!validateProductName(data.name)) {
    throw new ValidationError("Invalid product name");
  }

  if (!validatePrice(data.price)) {
    throw new ValidationError("Invalid price");
  }

  // Vérifier que le SKU n'existe pas
  const existing = await prisma.product.findUnique({
    where: { sku: data.sku },
  });

  if (existing) {
    throw new ValidationError("SKU already exists");
  }

  // Générer le slug
  const slug = data.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const product = await prisma.product.create({
    data: {
      sku: data.sku,
      name: data.name,
      description: data.description,
      price: data.price,
      categoryId: data.category,
      stock: data.stock,
      dosage: data.dosage,
      form: data.form,
      activeIngredient: data.activeIngredient,
      manufacturer: data.manufacturer,
      requiresRx: data.requiresRx,
      image: data.image,
      slug,
      minStock: 10,
      maxStock: 500,
    },
  });

  return product as unknown as Product;
};

/**
 * Met à jour un produit
 */
export const updateProduct = async (
  id: string,
  data: Prisma.ProductUpdateInput
) => {
  const product = await prisma.product.update({
    where: { id },
    data,
  });

  return product as unknown as Product;
};

/**
 * Supprime un produit
 */
export const deleteProduct = async (id: string) => {
  await prisma.product.delete({
    where: { id },
  });
};

/**
 * Récupère les catégories disponibles
 */
export const getCategories = async () => {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { products: true },
      },
    },
  });

  return categories;
};

/**
 * Décrémente le stock d'un produit
 */
export const decrementStock = async (productId: string, quantity: number) => {
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new NotFoundError("Product");
  }

  if (product.stock < quantity) {
    throw new ValidationError("Insufficient stock");
  }

  const updated = await prisma.product.update({
    where: { id: productId },
    data: {
      stock: {
        decrement: quantity,
      },
    },
  });

  return updated;
};

/**
 * Incrémente le stock d'un produit
 */
export const incrementStock = async (productId: string, quantity: number) => {
  const updated = await prisma.product.update({
    where: { id: productId },
    data: {
      stock: {
        increment: quantity,
      },
    },
  });

  return updated;
};
