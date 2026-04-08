import { NextRequest } from "next/server";
import { 
  getOrderById, 
  updateOrderStatus,
  updatePaymentStatus,
  cancelOrder 
} from "@/app/lib/services/orders";
import { 
  successResponse, 
  errorResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import { withAuth } from "@/app/lib/middleware/auth";

// ==========================================
// GET /api/orders/[id]
// ==========================================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const auth = await withAuth(request);
    if (!auth.success) {
      return errorResponse(auth.error || "Unauthorized", auth.status || 401);
    }

    const userId = auth.user?.role === "ADMIN" ? undefined : auth.user?.id;

    const order = await getOrderById(id, userId);
    return successResponse(order);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// PUT /api/orders/[id] (Admin only)
// ==========================================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const auth = await withAuth(request, "ADMIN");
    if (!auth.success) {
      return errorResponse(auth.error || "Unauthorized", auth.status || 401);
    }

    const data = await request.json();

    if (data.status) {
      const updated = await updateOrderStatus(id, data.status);
      return successResponse(updated, "Order status updated");
    }

    if (data.paymentStatus) {
      const updated = await updatePaymentStatus(id, data.paymentStatus);
      return successResponse(updated, "Payment status updated");
    }

    return errorResponse("No fields to update", 400);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// POST /api/orders/[id]/cancel
// ==========================================

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const auth = await withAuth(request);
    if (!auth.success) {
      return errorResponse(auth.error || "Unauthorized", auth.status || 401);
    }

    const data = await request.json();

    const order = await cancelOrder(id, data.reason);
    return successResponse(order, "Order cancelled successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
