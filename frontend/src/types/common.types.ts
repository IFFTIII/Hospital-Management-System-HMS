export type Id = string | number;

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export interface ApiError {
  code?: string;
  message: string;
  details?: unknown;
}

export interface PaginatedResult<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface Timestamped {
  created_at: string;
  updated_at: string;
}
