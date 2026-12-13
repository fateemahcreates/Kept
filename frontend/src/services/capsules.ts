
import { useAuthStore } from "../store/authStore";
import { refreshAccessToken } from "./auth";

const API_BASE_URL = "http://localhost:8000/api";

export interface CreateCapsuleData {
  title: string;
  recipient_name: string;
  recipient_greeting?: string;
  occasion?: string;
  description?: string;
}

export interface Capsule {
  id: string;
  title: string;
  recipient_name: string;
  recipient_greeting: string;
  occasion: string;
  description: string;
  cover_media: string | null;
  status: "draft" | "published" | "archived";
  theme: string | null;
  opens_at: string | null;
  first_opened_at: string | null;
  created_at: string;
  updated_at: string;
}

async function authenticatedRequest(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  const store = useAuthStore.getState();

  if (!store.accessToken) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const makeRequest = (accessToken: string) =>
    fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
      },
    });

  let response = await makeRequest(store.accessToken);

  if (response.status !== 401) {
    return response;
  }

  try {
    const newAccessToken = await refreshAccessToken();
    response = await makeRequest(newAccessToken);
    return response;
  } catch {
    throw new Error("Your session has expired. Please sign in again.");
  }
}

async function getErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  const errorData = await response.json().catch(() => null);

  if (errorData?.detail) {
    return errorData.detail;
  }

  if (errorData && typeof errorData === "object") {
    const firstError = Object.values(errorData).flat()[0];

    if (typeof firstError === "string") {
      return firstError;
    }
  }

  return fallback;
}

export async function createCapsule(
  data: CreateCapsuleData,
): Promise<Capsule> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/capsules/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Unable to create your capsule. Please try again.",
      ),
    );
  }

  return response.json() as Promise<Capsule>;
}

export async function saveCapsuleCover(
  capsuleId: string,
  mediaAssetId: string,
): Promise<Capsule> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/capsules/${capsuleId}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cover_media: mediaAssetId,
      }),
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Unable to save your cover. Please try again.",
      ),
    );
  }

  return response.json() as Promise<Capsule>;
}

export async function updateCapsule(
  capsuleId: string,
  data: Partial<CreateCapsuleData> & { theme?: string | null },
): Promise<Capsule> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/capsules/${capsuleId}/`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Unable to update your capsule. Please try again.",
      ),
    );
  }

  return response.json() as Promise<Capsule>;
}


export async function getCapsules(): Promise<Capsule[]> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/capsules/`,
    {
      method: "GET",
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(
        response,
        "Unable to load your capsules. Please try again.",
      ),
    );
  }

  return response.json() as Promise<Capsule[]>;
}
