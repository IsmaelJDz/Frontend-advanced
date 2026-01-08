export type AppError = {
  message: string;
  code?: string;
  status?: number;
};

export function normalizeError(error: unknown): AppError {
  if (error instanceof Error) {
    return { message: error.message };
  }

  if (typeof error === "object" && error !== null) {
    const err = error as {
      message?: string;
      code?: string;
      response?: {
        status?: number;
        data?: {
          message?: string;
        };
      };
    };

    return {
      message: err?.response?.data?.message || err?.message || "Something went wrong",
      status: err?.response?.status,
      code: err?.code,
    };
  }

  return { message: "Unexpected error" };
}
