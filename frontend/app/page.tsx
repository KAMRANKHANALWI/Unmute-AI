"use client";

import UploadSection from "@/components/UploadSection";
import LoadingState from "@/components/LoadingState";
// import SpeechCard from "@/components/SpeechCard";
// import AccessibilityCard from "@/components/AccessibilityCard";
import ConversationHistory from "@/components/ConversationHistory";
import Recorder from "@/components/Recorder";
import { useRecorder } from "@/hooks/useRecorder";

import { useVoice } from "@/hooks/useVoice";

export default function Home() {
  // const { loading, response, error, processAudio } = useVoice();
  const { loading, response, messages, error, processAudio } = useVoice();

  const { isRecording, startRecording, stopRecording } = useRecorder({
    onRecordingComplete: processAudio,
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Unmute AI</h1>

          <p className="mt-4 text-zinc-400">Your voice. Clearly understood.</p>
        </div>

        <UploadSection loading={loading} onUpload={processAudio} />

        <div className="flex justify-center">
          <Recorder
            isRecording={isRecording}
            startRecording={startRecording}
            stopRecording={stopRecording}
          />
        </div>

        {loading && <LoadingState />}

        {error && (
          <div className="rounded-xl border border-red-700 bg-red-900/20 p-4 text-red-400">
            {error}
          </div>
        )}

        {/* {response && (
          <>
            <SpeechCard speech={response.speech} />

            <AccessibilityCard accessibility={response.accessibility} />
          </>
        )} */}
        {messages.length > 0 && <ConversationHistory messages={messages} />}
      </div>
    </main>
  );
}
