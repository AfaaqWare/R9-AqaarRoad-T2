import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { forgetPassword } from "../api/forget-password";

import { ForgetPasswordPayload ,ForgetPasswordResponse} from "../types/forget-password-types";

export function useForgetPassword() {
    
  return useApiMutation< ForgetPasswordPayload, ForgetPasswordResponse >({

    mutationFn: forgetPassword,
  });
}