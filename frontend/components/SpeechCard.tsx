import { SpeechResult } from "@/types/voice";

interface SpeechCardProps {
  speech: SpeechResult;
}

export default function SpeechCard({
  speech,
}: SpeechCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <h2 className="mb-4 text-lg font-semibold">
        🎤 What I Heard
      </h2>

      <p className="mb-6 text-zinc-300">
        {speech.raw_transcript}
      </p>

      <div className="grid grid-cols-3 gap-4 text-sm">

        <div>
          <p className="text-zinc-500">Provider</p>
          <p>{speech.provider}</p>
        </div>

        <div>
          <p className="text-zinc-500">Language</p>
          <p>{speech.language}</p>
        </div>

        <div>
          <p className="text-zinc-500">Confidence</p>
          <p>{Math.round(speech.language_probability * 100)}%</p>
        </div>

      </div>

    </div>
  );
}