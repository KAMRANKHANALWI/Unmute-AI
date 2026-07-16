"use client";

import { useEffect, useState } from "react";


interface RecorderProps {
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => void;
}

export default function Recorder({
  isRecording,
  startRecording,
  stopRecording,
}: RecorderProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isRecording) {
      setSeconds(0);
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-6">
      {isRecording && (
        <>
          <div className="h-6 w-6 rounded-full bg-red-500 animate-pulse" />

          <p className="text-red-400 font-medium">Recording...</p>

          <p className="text-3xl font-bold tracking-wider">
            {minutes}:{secs}
          </p>
        </>
      )}

      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`rounded-xl px-8 py-3 font-semibold transition ${
          isRecording
            ? "bg-red-600 hover:bg-red-700"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isRecording ? "⏹ Stop Recording" : "🎤 Start Recording"}
      </button>
    </div>
  );
}
