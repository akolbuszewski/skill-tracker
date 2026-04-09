import { authSession } from "@/lib/auth/session";
import { authTokenStore } from "@/lib/auth/token-store";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  token: string;
};

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  authenticated?: boolean;
};

async function request<T>(path: string, options: RequestOptions = {}) {
  const headers = new Headers({ "Content-Type": "application/json" });
  const shouldAttachToken = options.authenticated ?? false;

  if (shouldAttachToken) {
    const token = authTokenStore.getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 401) {
    authSession.clearAndRedirectToLogin();
    throw new Error("UNAUTHORIZED");
  }

  if (!response.ok) {
    throw new Error("REQUEST_FAILED");
  }

  return (await response.json()) as T;
}

export const authApi = {
  login(payload: LoginPayload) {
    return request<LoginResponse>("/auth/login", {
      method: "POST",
      body: payload,
    });
  },
  getProfileStatus() {
    return request<string>("/auth/profile", {
      method: "GET",
      authenticated: true,
    });
  },
};
