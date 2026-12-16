import Cookies from "js-cookie";
import { ENV } from "@/config/env";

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
  hasToken() {
    return Boolean(Cookies.get(ENV.ACCESS_TOKEN_KEY));
  },
};
