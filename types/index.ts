// ==========================================
// TYPES GLOBAUX
// ==========================================

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: "USER" | "ADMIN" | "PHARMACIST";
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string;
  price: number;
  discountPrice?: number;
  category: string;
  activeIngredient?: string;
  dosage?: string;
  form?: string;
  manufacturer?: string;
  requiresRx: boolean;
  stock: number;
  minStock: number;
  image?: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  addressId: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "READY"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "RETURNED";

export type PaymentStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "REFUNDED";

export interface Address {
  id: string;
  userId: string;
  type: "SHIPPING" | "BILLING";
  label?: string;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

export interface Prescription {
  id: string;
  userId: string;
  orderId?: string;
  doctor: string;
  fileUrl: string;
  status: "PENDING" | "VERIFIED" | "REJECTED" | "USED" | "EXPIRED";
  uploadedAt: Date;
  expiresAt?: Date;
  verifiedBy?: string;
  verifiedAt?: Date;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  title: string;
  comment?: string;
  verified: boolean;
  helpful: number;
  createdAt: Date;
  updatedAt: Date;
}

// ==========================================
// REQUEST/RESPONSE TYPES
// ==========================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  status: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// ==========================================
// AUTH
// ==========================================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

// ==========================================
// PRODUCT FILTERS
// ==========================================

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  inStock?: boolean;
  requiresRx?: boolean;
  page?: number;
  limit?: number;
}

// ==========================================
// CART
// ==========================================

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// ==========================================
// CHECKOUT
// ==========================================

export interface CheckoutRequest {
  addressId: string;
  paymentMethod: "card" | "wallet";
  prescriptionFile?: File;
  couponCode?: string;
}

export interface CheckoutResponse {
  orderId: string;
  orderNumber: string;
  clientSecret?: string;
  redirectUrl?: string;
}
