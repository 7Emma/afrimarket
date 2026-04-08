import { NextResponse } from "next/server";
import { ApiResponse, PaginatedResponse } from "@/types";

// ==========================================
// RESPONSE HELPERS
// ==========================================

export const successResponse = <T>(
  data: T,
  message?: string,
  status: number = 200
): NextResponse<ApiResponse<T>> => {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
      status,
    },
    { status }
  );
};

export const errorResponse = (
  error: string,
  status: number = 400,
  code?: string
): NextResponse<ApiResponse> => {
  return NextResponse.json(
    {
      success: false,
      error,
      code,
      status,
    },
    { status }
  );
};

export const paginatedResponse = <T>(
  data: T[],
  page: number,
  limit: number,
  total: number,
  status: number = 200
): NextResponse<
  ApiResponse<PaginatedResponse<T>> & { status: number }
> => {
  const pages = Math.ceil(total / limit);

  return NextResponse.json(
    {
      success: true,
      data: {
        data,
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      },
      status,
    },
    { status }
  );
};

export const createdResponse = <T>(
  data: T,
  message: string = "Created successfully"
): NextResponse<ApiResponse<T>> => {
  return successResponse(data, message, 201);
};

export const noContentResponse = (): NextResponse => {
  return NextResponse.json(null, { status: 204 });
};
