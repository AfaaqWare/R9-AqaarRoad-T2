import Cookies from "js-cookie";
import { ENV } from "@/config/env";

const RESET_EMAIL_KEY = "reset_password_email";
const RESET_TOKEN_KEY = "reset_password_token";

export const TokenService = {
  setToken(token: string, expiresDays = 1) {
    Cookies.set(ENV.ACCESS_TOKEN_KEY, token, {
      expires: expiresDays,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  },
  getToken() {
    return Cookies.get(ENV.ACCESS_TOKEN_KEY);
  },
  removeToken() {
    Cookies.remove(ENV.ACCESS_TOKEN_KEY);
  },
  setRefreshToken(token: string, expiresDays = 30) {
    Cookies.set(ENV.REFRESH_TOKEN_KEY, token, {
      expires: expiresDays,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  },
  getRefreshToken() {
    return Cookies.get(ENV.REFRESH_TOKEN_KEY);
  },
  removeRefreshToken() {
    Cookies.remove(ENV.REFRESH_TOKEN_KEY);
  },
  hasToken() {
    return Boolean(Cookies.get(ENV.ACCESS_TOKEN_KEY));
  },
  // Reset password email
  setResetEmail(email: string, expiresDays = 1) {
    Cookies.set(RESET_EMAIL_KEY, email, {
      expires: expiresDays,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  },

  getResetEmail() {
    return Cookies.get(RESET_EMAIL_KEY);
  },
  removeResetEmail() {
    Cookies.remove(RESET_EMAIL_KEY);
  },

  // Reset password OTP
  setResetToken(token: string, expiresDays = 1) {
    Cookies.set(RESET_TOKEN_KEY, token, {
      expires: expiresDays,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  },

  getResetToken() {
    return Cookies.get(RESET_TOKEN_KEY);
  },

  removeResetToken() {
    Cookies.remove(RESET_TOKEN_KEY);
  },
};
