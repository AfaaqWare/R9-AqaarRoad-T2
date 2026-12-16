import { isAxiosError } from "axios";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const message = error.response?.data?.message ?? error.response?.data?.error;
    if (Array.isArray(message)) return message.join(" ");
    if (typeof message === "string" && message.trim()) return message;
    return fallback;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
