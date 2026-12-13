
import { useAuthStore } from "../store/authStore";

const API_BASE_URL = "http://localhost:8000/api";

export interface LoginResponse {
  refresh: string;
  access: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

interface RefreshResponse {
  access: string;
  refresh?: string;
}

export async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/token/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);

    throw new Error(
      data?.detail || "Unable to sign in. Please check your credentials.",
    );
  }

  const data: LoginResponse = await response.json();

  useAuthStore.getState().setTokens(data.access, data.refresh);

  return data;
}

export async function refreshAccessToken(): Promise<string> {
  const store = useAuthStore.getState();
  const refreshToken = store.refreshToken;

  if (!refreshToken) {
    store.logout();
    throw new Error("Your session has expired. Please sign in again.");
  }

  const response = await fetch(`${API_BASE_URL}/auth/token/refresh/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!response.ok) {
    store.logout();
    throw new Error("Your session has expired. Please sign in again.");
  }

  const data: RefreshResponse = await response.json();

  // Preserve the existing refresh token unless rotation returns a new one.
  store.setTokens(data.access, data.refresh ?? refreshToken);

  return data.access;
}

export function logout(): void {
  useAuthStore.getState().logout();
}
