"use client";

import { useState } from "react";

import { uploadAudio } from "@/lib/api";
import { VoiceProcessResponse } from "@/types/voice";

export function useVoice() {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [response, setResponse] = useState<VoiceProcessResponse | null>(null);

  async function processAudio(file: File) {
    try {
      setLoading(true);

      setError("");

      const result = await uploadAudio(file);

      setResponse(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResponse(null);

    setError("");
  }

  return {
    loading,
    error,
    response,
    processAudio,
    reset,
  };
}
