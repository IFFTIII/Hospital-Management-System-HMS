
import { ApiError } from "./api-error";
import type {
  ApiRequestOptions,
  CsrfTokenResponse,
} from "./api.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://127.0.0.1:8000/api/v1"
).replace(/\/+$/, "");

const CSRF_ENDPOINT = "/auth/csrf/";

let csrfToken: string | null = null;

function buildUrl(path: string): string {
  const normalizedPath = path.replace(/^\/+/, "");

  return `${API_BASE_URL}/${normalizedPath}`;
}

function isUnsafeMethod(method: string): boolean {
  return !["GET", "HEAD", "OPTIONS", "TRACE"].includes(
    method.toUpperCase(),
  );
}

function isFormDataBody(body: BodyInit | null | undefined): boolean {
  return typeof FormData !== "undefined" && body instanceof FormData;
}

export function setCsrfToken(token: string | null): void {
  csrfToken = token;
}

export function clearCsrfToken(): void {
  csrfToken = null;
}

export async function refreshCsrfToken(): Promise<string> {
  const response = await fetch(buildUrl(CSRF_ENDPOINT), {
    method: "GET",
    credentials: "include",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw await ApiError.fromResponse(response);
  }

  const data = (await response.json()) as CsrfTokenResponse;

  if (!data.csrfToken || typeof data.csrfToken !== "string") {
    throw new ApiError(
      "The server did not return a valid CSRF token.",
      response.status,
      "csrf_token_missing",
    );
  }

  csrfToken = data.csrfToken;

  return csrfToken;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    skipCsrf = false,
    headers: suppliedHeaders,
    ...requestOptions
  } = options;

  const method = (requestOptions.method ?? "GET").toUpperCase();
  const headers = new Headers(suppliedHeaders);

  headers.set("Accept", "application/json");

  if (
    typeof requestOptions.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (
    requestOptions.body &&
    !isFormDataBody(requestOptions.body) &&
    !headers.has("Content-Type") &&
    typeof requestOptions.body !== "string"
  ) {
    // Non-string bodies must provide their own Content-Type when needed.
  }

  if (!skipCsrf && isUnsafeMethod(method)) {
    const token = csrfToken ?? (await refreshCsrfToken());
    headers.set("X-CSRFToken", token);
  }

  const response = await fetch(buildUrl(path), {
    ...requestOptions,
    method,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw await ApiError.fromResponse(response);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
