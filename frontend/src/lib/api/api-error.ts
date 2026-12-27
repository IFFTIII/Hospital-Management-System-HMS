
import type { ApiErrorBody } from "./api.types";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: unknown;

  constructor(
    message: string,
    status: number,
    code = "api_error",
    details?: unknown,
  ) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    let payload: unknown;

    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    const errorBody = this.extractErrorBody(payload);

    return new ApiError(
      errorBody.message ?? response.statusText ?? "The request failed.",
      response.status,
      errorBody.code ?? "api_error",
      errorBody.details,
    );
  }

  private static extractErrorBody(payload: unknown): ApiErrorBody {
    if (typeof payload !== "object" || payload === null) {
      return {};
    }

    const record = payload as Record<string, unknown>;
    const nestedError = record.error;

    if (typeof nestedError === "object" && nestedError !== null) {
      const error = nestedError as Record<string, unknown>;

      return {
        code: typeof error.code === "string" ? error.code : undefined,
        message:
          typeof error.message === "string" ? error.message : undefined,
        details: error.details,
      };
    }

    return {
      code: typeof record.code === "string" ? record.code : undefined,
      message:
        typeof record.message === "string" ? record.message : undefined,
      details: record.details,
    };
  }
}
