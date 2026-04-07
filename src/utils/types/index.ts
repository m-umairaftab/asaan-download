// Global TypeScript types shared across the entire app.
// Feature-specific types should live inside their respective screen/service folders.

export type ApiResponse<T> = {
  data: T;
  message: string;
  success: boolean;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
};

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

export type ID = string | number;
