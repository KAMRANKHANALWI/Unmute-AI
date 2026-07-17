import { ChatResponse, VoiceProcessResponse } from "@/types/voice";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export async function uploadAudio(
  file: File,
  sessionId?: string,
): Promise<VoiceProcessResponse> {
  const formData = new FormData();

  formData.append("audio", file);

  const url = new URL(`${API_BASE_URL}/voice/process`);

  if (sessionId) {
    url.searchParams.append("session_id", sessionId);
  }

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to process audio.");
  }

  return response.json();
}

export async function chat(
  message: string,
  sessionId?: string,
): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      session_id: sessionId,
      message,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to chat.");
  }

  return response.json();
}