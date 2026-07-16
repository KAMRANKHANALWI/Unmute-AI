import { VoiceProcessResponse } from "@/types/voice";

const API_URL = "http://127.0.0.1:8000/api/voice/process";

export async function uploadAudio(file: File): Promise<VoiceProcessResponse> {
  const formData = new FormData();

  formData.append("audio", file);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to process audio.");
  }

  return response.json();
}
