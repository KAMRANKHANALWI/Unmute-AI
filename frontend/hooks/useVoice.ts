"use client";

import { useState } from "react";

import { chat, uploadAudio } from "@/lib/api";
import { speak } from "@/lib/speech";

import { ConversationMessage } from "@/types/conversation";
import { ChatResponse, VoiceProcessResponse } from "@/types/voice";

export function useVoice() {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [response, setResponse] =
    useState<VoiceProcessResponse | null>(null);

  const [messages, setMessages] =
    useState<ConversationMessage[]>([]);

  const [sessionId, setSessionId] =
    useState<string>();

  async function processAudio(file: File) {
    try {
      setLoading(true);

      setError("");

      // ----------------------------
      // Step 1
      // Speech + Accessibility
      // ----------------------------
      const voiceResult = await uploadAudio(
        file,
        sessionId,
      );

      setResponse(voiceResult);

      setSessionId(voiceResult.session_id);

      // ----------------------------
      // Step 2
      // Chat
      // ----------------------------
      const chatResult: ChatResponse = await chat(
        voiceResult.accessibility.clean_transcript,
        voiceResult.session_id,
      );

      // ----------------------------
      // Step 3
      // Update conversation
      // ----------------------------
      setMessages((previous) => [
        ...previous,

        {
          id: crypto.randomUUID(),
          role: "user",
          transcript: voiceResult.speech.raw_transcript,
          understood: voiceResult.accessibility.clean_transcript,
          content: voiceResult.accessibility.clean_transcript,
        },

        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: chatResult.reply,
        },
      ]);

      // ----------------------------
      // Step 4
      // Speak
      // ----------------------------
      speak(chatResult.reply);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResponse(null);

    setMessages([]);

    setSessionId(undefined);

    setError("");
  }

  return {
    loading,
    error,
    response,
    messages,
    processAudio,
    reset,
  };
}