import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { TokenService } from "@/services/tokenService";
import { logout, type LogoutPayload } from "../api/logout";

export function useLogout() {
  return useApiMutation<LogoutPayload, void>({
    mutationFn: logout,
    options: {
      onSuccess: () => {
        TokenService.removeToken();
        TokenService.removeRefreshToken();
      },
    },
  });
}
