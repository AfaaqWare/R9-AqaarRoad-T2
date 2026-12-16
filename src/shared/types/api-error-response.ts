export interface ApiErrorResponse {
  message?: string | string[];
  error?: string;
  code?: string;
  statusCode?: number;
}
