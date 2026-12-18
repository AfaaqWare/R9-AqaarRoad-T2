import { TokenService } from "@/services/tokenService";
import { toast } from "sonner";

type LogoutOptions = {
  successMessage: string;
  onComplete?: () => void;
};

export function logout({ successMessage, onComplete }: LogoutOptions) {
  TokenService.removeToken();
  onComplete?.();
  toast.success(successMessage);
  window.setTimeout(() => window.location.reload(), 1200);
}
