import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { signIn } from "../api/signIn";
import type { SignInRequest, SignInResponse } from "../types/signin.types";
import { useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { getCallbackUrlFromLocation } from "../utils/callbackUrl";

export function useSignIn() {
    const router = useRouter();

    return useApiMutation<SignInRequest, SignInResponse>({
        mutationFn: signIn,
        options: {
            onSuccess: (response) => {
                TokenService.setToken(response.accessToken)
                if (response.refreshToken) TokenService.setRefreshToken(response.refreshToken)
                router.push(getCallbackUrlFromLocation())
            },
        }
    })
}
