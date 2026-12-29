import type { RegisterRequest } from "./register.types";

export type RegisterFormValues = Pick<
  RegisterRequest,
  | "userName"
  | "firstName"
  | "lastName"
  | "nationalId"
  | "email"
  | "phoneNumber"
  | "password"
  | "confirmPassword"
  | "role"
>;
