import { Prisma } from "@prisma/client";

// ==========================================
// ERROR HANDLING
// ==========================================

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class ValidationError extends ApiError {
  constructor(message: string) {
    super(400, message, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string = "Resource") {
    super(404, `${resource} not found`, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message: string = "Unauthorized") {
    super(401, message, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = "Forbidden") {
    super(403, message, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class ConflictError extends ApiError {
  constructor(message: string = "Conflict") {
    super(409, message, "CONFLICT");
    this.name = "ConflictError";
  }
}

export class InternalServerError extends ApiError {
  constructor(message: string = "Internal Server Error") {
    super(500, message, "INTERNAL_SERVER_ERROR");
    this.name = "InternalServerError";
  }
}

export const handleApiError = (error: unknown) => {
  if (error instanceof ApiError) {
    return {
      status: error.statusCode,
      body: {
        success: false,
        error: error.message,
        code: error.code,
      },
    };
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return {
      status: 503,
      body: {
        success: false,
        error: "Database unavailable. Please try again later.",
        code: "DATABASE_UNAVAILABLE",
      },
    };
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return {
      status: 400,
      body: {
        success: false,
        error: "Invalid database query payload",
        code: "DATABASE_VALIDATION_ERROR",
      },
    };
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return {
        status: 409,
        body: {
          success: false,
          error: "A record with this value already exists",
          code: "CONFLICT",
        },
      };
    }

    if (error.code === "P2025") {
      return {
        status: 404,
        body: {
          success: false,
          error: "Record not found",
          code: "NOT_FOUND",
        },
      };
    }
  }

  console.error("Unexpected error:", error);

  return {
    status: 500,
    body: {
      success: false,
      error:
        error instanceof Error && process.env.NODE_ENV !== "production"
          ? error.message
          : "Internal Server Error",
      code: "INTERNAL_SERVER_ERROR",
    },
  };
};
