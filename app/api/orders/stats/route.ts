import { NextRequest } from "next/server";
import { getOrderStats } from "@/app/lib/services/orders";
import { successResponse, errorResponse } from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import { withAuth } from "@/app/lib/middleware/auth";

// ==========================================
// GET /api/orders/stats (Admin only)
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const auth = await withAuth(request, "ADMIN");
    if (!auth.success) {
      return errorResponse(auth.error || "Unauthorized", auth.status || 401);
    }

    const stats = await getOrderStats();
    return successResponse(stats);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
