"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type {
  RegisterRequest,
  RegisterResponse,
} from "../types/register.types";
import registerApi from "../api/registerApi";

export default function useRegister() {
  return useApiMutation<
    RegisterRequest,
    RegisterResponse
  >({
    mutationFn: registerApi,
  });
}