
import { refreshAccessToken } from "./auth";
import { useAuthStore } from "../store/authStore";

const API_BASE_URL = "http://localhost:8000/api";

export interface ThemePalette {
  background: string;
  surface: string;
  accent: string;
  text: string;
  muted: string;
}

export interface KeptTheme {
  id: string;
  name: string;
  description: string;
  config: {
    palette?: ThemePalette;
    typography?: string;
    texture?: string;
    photography?: string;
    character?: string;
  };
  created_at: string;
  updated_at: string;
}

export async function getThemes(): Promise<KeptTheme[]> {
  const store = useAuthStore.getState();

  if (!store.accessToken) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const request = (token: string) =>
    fetch(`${API_BASE_URL}/themes/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

  let response = await request(store.accessToken);

  if (response.status === 401) {
    const token = await refreshAccessToken();
    response = await request(token);
  }

  if (!response.ok) {
    throw new Error("Unable to load KEPT's visual worlds.");
  }

  return response.json() as Promise<KeptTheme[]>;
}
