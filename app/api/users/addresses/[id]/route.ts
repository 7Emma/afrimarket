import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { 
  getAddressById, 
  updateAddress, 
  deleteAddress, 
  setDefaultAddress 
} from "@/app/lib/services/users";
import { 
  successResponse, 
  errorResponse, 
  noContentResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// GET /api/users/addresses/[id]
// ==========================================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const address = await getAddressById(id, userId);
    return successResponse(address);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// PUT /api/users/addresses/[id]
// ==========================================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const data = await request.json();
    const updated = await updateAddress(id, userId, data);

    return successResponse(updated, "Address updated successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// DELETE /api/users/addresses/[id]
// ==========================================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    await deleteAddress(id, userId);
    return noContentResponse();
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// POST /api/users/addresses/[id]/set-default
// ==========================================

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return errorResponse("Unauthorized", 401);
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) return errorResponse("User ID not found", 401);

    const address = await setDefaultAddress(id, userId);
    return successResponse(address, "Default address updated");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
