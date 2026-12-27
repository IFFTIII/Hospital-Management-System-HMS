export interface ApiErrorBody {
  code?: string;
  message?: string;
  details?: unknown;
}

export interface ApiErrorResponse {
  error?: ApiErrorBody;
}

export interface CsrfTokenResponse {
  csrfToken: string;
}

export interface ApiRequestOptions extends RequestInit {
  skipCsrf?: boolean;
}