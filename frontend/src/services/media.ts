
import { useAuthStore } from "../store/authStore";

const API_BASE_URL = "http://localhost:8000/api";

export interface MediaAsset {
  id: string;
  file: string;
  media_type: "image" | "video" | "audio" | "document";
  original_filename: string;
  mime_type: string;
  file_size: number;
  created_at: string;
}

export async function uploadCoverImage(
  file: File,
): Promise<MediaAsset> {
  const accessToken = useAuthStore.getState().accessToken;

  if (!accessToken) {
    throw new Error("Please sign in before uploading a cover.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/media/upload/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail || "Unable to upload your cover image.",
    );
  }

  return response.json() as Promise<MediaAsset>;
}