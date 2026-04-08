import { NextRequest } from "next/server";
import { changePassword } from "@/app/lib/services/auth";
import { successResponse, errorResponse } from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// POST /api/auth/change-password
// ==========================================

export async function POST(request: NextRequest) {
  try {
    // TODO: Récupérer userId du token JWT
    const userId = "user_id_from_token";

    const { oldPassword, newPassword, confirmPassword } = await request.json();

    if (newPassword !== confirmPassword) {
      return errorResponse("Passwords do not match", 400);
    }

    await changePassword(userId, oldPassword, newPassword);

    return successResponse(
      null,
      "Password changed successfully"
    );
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
