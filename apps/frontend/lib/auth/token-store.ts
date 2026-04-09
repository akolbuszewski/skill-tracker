const AUTH_TOKEN_STORAGE_KEY = "skill-tracker.auth.token";

export interface TokenStore {
  getToken: () => string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
}

function canUseLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export const authTokenStore: TokenStore = {
  getToken() {
    if (!canUseLocalStorage()) {
      return null;
    }

    return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  },
  setToken(token: string) {
    if (!canUseLocalStorage()) {
      return;
    }

    window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  },
  clearToken() {
    if (!canUseLocalStorage()) {
      return;
    }

    window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  },
};
