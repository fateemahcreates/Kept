
import { useAuthStore } from "../store/authStore";
import { refreshAccessToken } from "./auth";

const API_BASE_URL = "http://localhost:8000/api";

export type MemoryType =
  | "memory"
  | "voice"
  | "moment"
  | "letter"
  | "soundtrack"
  | "place"
  | "future_memory"
  | "open_when";

export interface Memory {
  id: string;
  capsule: string;
  type: MemoryType;
  title: string;
  story: string;
  payload: Record<string, unknown>;
  occurred_on: string | null;
  place_name: string;
  order: number;
  scene_x: number;
  scene_y: number;
  scene_depth: number;
  scene_scale: number;
  object_skin: string;
  created_at: string;
  updated_at: string;
}

export interface CreateMemoryData {
  capsule: string;
  type: MemoryType;
  title: string;
  story: string;
  occurred_on?: string | null;
  place_name?: string;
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

export async function getMemories(capsuleId: string): Promise<Memory[]> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/memories/`,
    { method: "GET" },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Unable to load your memories."),
    );
  }

  const memories = (await response.json()) as Memory[];

  return memories.filter((memory) => memory.capsule === capsuleId);
}

export async function createMemory(
  data: CreateMemoryData,
): Promise<Memory> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/memories/`,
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
      await getErrorMessage(response, "Unable to save your memory."),
    );
  }

  return response.json() as Promise<Memory>;
}



export async function updateMemory(
  memoryId: string,
  data: Partial<CreateMemoryData>,
): Promise<Memory> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/memories/${memoryId}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Unable to update your memory."),
    );
  }

  return response.json() as Promise<Memory>;
}

export async function deleteMemory(memoryId: string): Promise<void> {
  const response = await authenticatedRequest(
    `${API_BASE_URL}/memories/${memoryId}/`,
    {
      method: "DELETE",
    },
  );

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Unable to delete your memory."),
    );
  }
}
