"use client";

import { useRef, useState } from "react";

interface UseRecorderProps {
  onRecordingComplete: (file: File) => void;
}

export function useRecorder({ onRecordingComplete }: UseRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const chunksRef = useRef<Blob[]>([]);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    const recorder = new MediaRecorder(stream);

    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, {
        type: "audio/webm",
      });

      const file = new File([blob], "recording.webm", {
        type: "audio/webm",
      });

      onRecordingComplete(file);

      stream.getTracks().forEach((track) => track.stop());
    };

    recorder.start();

    mediaRecorderRef.current = recorder;

    setIsRecording(true);
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();

    setIsRecording(false);
  }

  return {
    isRecording,
    startRecording,
    stopRecording,
  };
}
