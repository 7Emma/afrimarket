import { getPrismaClient } from "@/app/lib/db";
import { PrismaClient } from "@prisma/client";
import { Order, OrderStatus } from "@/types";
import { NotFoundError, ValidationError, ForbiddenError } from "@/app/lib/utils/errors";
import { decrementStock, incrementStock } from "./products";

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
// ORDER SERVICES
// ==========================================

/**
 * Récupère toutes les commandes d'un utilisateur
 */
export const getUserOrders = async (
  userId: string,
  page: number = 1,
  limit: number = 10
) => {
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.count({ where: { userId } }),
  ]);

  return {
    orders,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Récupère une commande par ID
 */
export const getOrderById = async (
  orderId: string,
  userId?: string
): Promise<Order> => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } } },
  });

  if (!order) {
    throw new NotFoundError("Order");
  }

  // Vérifier que l'utilisateur peut accéder à cette commande
  if (userId && order.userId !== userId) {
    throw new ForbiddenError("You cannot access this order");
  }

  return order as unknown as Order;
};

/**
 * Crée une nouvelle commande
 */
export const createOrder = async (
  userId: string,
  data: {
    items: Array<{ productId: string; quantity: number }>;
    addressId: string;
    couponCode?: string;
  }
) => {
  // Vérifier que l'adresse appartient à l'utilisateur
  const address = await prisma.address.findUnique({
    where: { id: data.addressId },
  });

  if (!address || address.userId !== userId) {
    throw new ValidationError("Invalid address");
  }

  // Récupérer les produits et calculer le total
  let subtotal = 0;
  const orderItems: Array<{
    productId: string;
    quantity: number;
    price: number;
    discount: number;
    total: number;
  }> = [];

  for (const item of data.items) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
    });

    if (!product) {
      throw new ValidationError(`Product ${item.productId} not found`);
    }

    if (product.stock < item.quantity) {
      throw new ValidationError(`Insufficient stock for ${product.name}`);
    }

    const itemTotal = product.price * item.quantity;
    subtotal += itemTotal;

    orderItems.push({
      productId: product.id,
      quantity: item.quantity,
      price: product.price,
      discount: 0,
      total: itemTotal,
    });
  }

  // Appliquer le coupon si fourni
  let discount = 0;
  if (data.couponCode) {
    const coupon = await prisma.coupon.findUnique({
      where: { code: data.couponCode },
    });

    if (coupon && coupon.isActive) {
      if (coupon.type === "PERCENTAGE") {
        discount = (subtotal * coupon.value) / 100;
        if (coupon.maxDiscount) {
          discount = Math.min(discount, coupon.maxDiscount);
        }
      } else {
        discount = coupon.value;
      }

      // Mettre à jour l'utilisation du coupon
      await prisma.coupon.update({
        where: { id: coupon.id },
        data: { uses: { increment: 1 } },
      });
    }
  }

  // Calculer les frais de port et taxes
  const shippingFee = subtotal > 50 ? 0 : 9.99;
  const tax = (subtotal + shippingFee - discount) * 0.2; // 20% TVA
  const total = subtotal + shippingFee + tax - discount;

  // Créer la commande
  const orderNumber = `CMD-${Date.now()}`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId,
      addressId: data.addressId,
      subtotal,
      shippingFee,
      tax,
      discount,
      total,
      status: "PENDING",
      paymentStatus: "PENDING",
      items: {
        create: orderItems,
      },
    },
    include: { items: { include: { product: true } } },
  });

  // Décrémenter le stock de chaque produit
  for (const item of data.items) {
    await decrementStock(item.productId, item.quantity);
  }

  return order;
};

/**
 * Met à jour le statut d'une commande
 */
export const updateOrderStatus = async (
  orderId: string,
  status: OrderStatus
) => {
  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status },
    include: { items: { include: { product: true } } },
  });

  return order;
};

/**
 * Met à jour le statut de paiement
 */
export const updatePaymentStatus = async (
  orderId: string,
  paymentStatus: "COMPLETED" | "FAILED" | "REFUNDED"
) => {
  const order = await prisma.order.update({
    where: { id: orderId },
    data: { paymentStatus },
    include: { items: { include: { product: true } } },
  });

  return order;
};

/**
 * Annule une commande
 */
export const cancelOrder = async (orderId: string, reason?: string) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!order) {
    throw new NotFoundError("Order");
  }

  if (
    order.status !== "PENDING" &&
    order.status !== "CONFIRMED" &&
    order.status !== "PROCESSING"
  ) {
    throw new ValidationError("Cannot cancel this order");
  }

  // Restaurer le stock
  for (const item of order.items) {
    await incrementStock(item.productId, item.quantity);
  }

  // Mettre à jour la commande
  const updated = await prisma.order.update({
    where: { id: orderId },
    data: {
      status: "CANCELLED",
      cancelReason: reason,
    },
    include: { items: { include: { product: true } } },
  });

  return updated;
};

/**
 * Récupère toutes les commandes (admin)
 */
export const getAllOrders = async (page: number = 1, limit: number = 20) => {
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      include: {
        user: true,
        items: { include: { product: true } },
      },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.count(),
  ]);

  return {
    orders,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Récupère les statistiques de commandes
 */
export const getOrderStats = async () => {
  const [
    totalOrders,
    totalRevenue,
    pendingOrders,
    shippedOrders,
    cancelledOrders,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { paymentStatus: "COMPLETED" },
    }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.count({ where: { status: "SHIPPED" } }),
    prisma.order.count({ where: { status: "CANCELLED" } }),
  ]);

  return {
    totalOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    pendingOrders,
    shippedOrders,
    cancelledOrders,
    conversionRate: totalOrders > 0 ? (shippedOrders / totalOrders) * 100 : 0,
  };
};
