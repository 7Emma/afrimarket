import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { 
  getUserAddresses, 
  createAddress 
} from "@/app/lib/services/users";
import { 
  successResponse, 
  errorResponse, 
  createdResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// GET /api/users/addresses
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const addresses = await getUserAddresses(userId);
    return successResponse(addresses);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// POST /api/users/addresses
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
    const address = await createAddress(userId, data);

    return createdResponse(address, "Address created successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
