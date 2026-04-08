import { successResponse } from "@/app/lib/utils/response";

// ==========================================
// GET /api/health
// ==========================================

export async function GET() {
  return successResponse(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    },
    "API is healthy"
  );
}
