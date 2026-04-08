import { NextRequest } from "next/server";
import { 
  getProductById, 
  updateProduct, 
  deleteProduct 
} from "@/app/lib/services/products";
import { 
  successResponse, 
  errorResponse, 
  noContentResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";

// ==========================================
// GET /api/products/[id]
// ==========================================

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    return successResponse(product);
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// PUT /api/products/[id]
// ==========================================

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    // TODO: Vérifier authentification (admin/pharmacist)

    const data = await request.json();
    const product = await updateProduct(id, data);

    return successResponse(product, "Product updated successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// DELETE /api/products/[id]
// ==========================================

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    // TODO: Vérifier authentification (admin)

    await deleteProduct(id);
    return noContentResponse();
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
