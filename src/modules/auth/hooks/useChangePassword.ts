
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { changePassword } from "../api/change-password";
import {
  ChangePasswordPayload,
  ChangePasswordResponse,
} from "../types/change-password.types";

export function useChangePassword() {
  return useApiMutation<ChangePasswordPayload, ChangePasswordResponse>({
    mutationFn: changePassword,
  });
}
