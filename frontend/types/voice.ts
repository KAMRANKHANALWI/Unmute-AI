export interface SpeechResult {
  provider: string;
  language: string;
  language_probability: number;
  raw_transcript: string;
}

export interface AccessibilityResult {
  original_transcript: string;
  clean_transcript: string;
  intent: string;
  confidence_score: number;
  needs_clarification: boolean;
  clarification_question: string | null;
}

export interface VoiceProcessResponse {
  filename: string;
  speech: SpeechResult;
  accessibility: AccessibilityResult;
}
