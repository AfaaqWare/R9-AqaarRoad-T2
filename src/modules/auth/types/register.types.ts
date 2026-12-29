export interface RegisterRequest  {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  role: string;
};

export interface RegisterResponse{
    accessToken: string
}