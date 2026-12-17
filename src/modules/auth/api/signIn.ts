import apiClient from "@/services/ApiClient";
import { SignInRequest, SignInResponse } from "../types/signin.types";

export function signIn(payload: SignInRequest) {
    return apiClient.post<SignInResponse>("/api/Auth/login", payload)
}