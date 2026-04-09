import { authTokenStore } from "@/lib/auth/token-store";

export const authSession = {
  isAuthenticated() {
    return Boolean(authTokenStore.getToken());
  },
  logout() {
    authTokenStore.clearToken();

    if (typeof window !== "undefined") {
      window.location.assign("/login");
    }
  },
  clearAndRedirectToLogin() {
    authTokenStore.clearToken();

    if (typeof window === "undefined") {
      return;
    }

    if (window.location.pathname !== "/login") {
      window.location.assign("/login");
    }
  },
};
