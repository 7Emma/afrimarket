import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { 
  getUserProfile, 
  updateUserProfile 
} from "@/app/lib/services/users";
import { 
  successResponse, 
  errorResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// GET /api/users/profile
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const profile = await getUserProfile(userId);
    return successResponse(profile);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// PUT /api/users/profile
// ==========================================

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const data = await request.json();
    const updated = await updateUserProfile(userId, data);

    return successResponse(updated, "Profile updated successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
