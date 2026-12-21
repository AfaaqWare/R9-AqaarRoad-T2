import apiClient from "@/services/ApiClient";
import {
  RegisterRequest,
  RegisterResponse,
} from "../types/register.types";

export default function registerApi(payload: RegisterRequest) {
  return apiClient.post<RegisterResponse>(
    "/api/Auth/register",
    payload
  );
}