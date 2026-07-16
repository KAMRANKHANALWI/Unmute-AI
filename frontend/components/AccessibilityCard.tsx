import { AccessibilityResult } from "@/types/voice";

interface AccessibilityCardProps {
  accessibility: AccessibilityResult;
}

export default function AccessibilityCard({
  accessibility,
}: AccessibilityCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <h2 className="mb-4 text-lg font-semibold">
        ✨ What I Understood
      </h2>

      <p className="mb-6 text-zinc-300">
        {accessibility.clean_transcript}
      </p>

      <div className="space-y-3">

        <div>
          <span className="text-zinc-500">Intent:</span>{" "}
          <span>{accessibility.intent}</span>
        </div>

        <div>
          <span className="text-zinc-500">Confidence:</span>{" "}
          <span>
            {Math.round(accessibility.confidence_score * 100)}%
          </span>
        </div>

        {accessibility.needs_clarification && (
          <div className="rounded-lg border border-yellow-700 bg-yellow-900/20 p-4">
            <p className="font-medium text-yellow-400">
              Clarification Needed
            </p>

            <p className="mt-2 text-zinc-300">
              {accessibility.clarification_question}
            </p>
          </div>
        )}

      </div>

    </div>
  );
}