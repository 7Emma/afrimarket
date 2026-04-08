import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { 
  getUserOrders, 
  createOrder,
  getAllOrders
} from "@/app/lib/services/orders";
import { 
  errorResponse, 
  createdResponse,
  paginatedResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// GET /api/orders
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    const userRole = (session.user as { role?: string }).role;
    if (!userId) return errorResponse("User ID not found", 401);

    const searchParams = request.nextUrl.searchParams;
    const page = searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1;
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : 10;

    // Si admin, récupérer toutes les commandes
    if (userRole === "ADMIN") {
      const result = await getAllOrders(page, limit);
      return paginatedResponse(
        result.orders,
        result.pagination.page,
        result.pagination.limit,
        result.pagination.total
      );
    }

    // Sinon, récupérer les commandes de l'utilisateur
    const result = await getUserOrders(userId, page, limit);
    return paginatedResponse(
      result.orders,
      result.pagination.page,
      result.pagination.limit,
      result.pagination.total
    );
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// POST /api/orders
// ==========================================

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const data = await request.json();

    const order = await createOrder(userId, {
      items: data.items,
      addressId: data.addressId,
      couponCode: data.couponCode,
    });

    return createdResponse(order, "Order created successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
