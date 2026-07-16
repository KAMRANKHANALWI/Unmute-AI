import { VoiceProcessResponse } from "@/types/voice";

// export function speakResponse(response: VoiceProcessResponse) {
//   const synth = window.speechSynthesis;

//   const voices = synth.getVoices();

//   console.table(
//     voices.map((v) => ({
//       name: v.name,
//       lang: v.lang,
//       default: v.default,
//     }))
//   );

//   const message = response.accessibility.needs_clarification
//     ? response.accessibility.clarification_question ??
//       "Could you repeat that?"
//     : `I understood. ${response.accessibility.clean_transcript}`;

//   const utterance = new SpeechSynthesisUtterance(message);

//   synth.speak(utterance);
// }

export function speakResponse(response: VoiceProcessResponse) {
  const synth = window.speechSynthesis;

  synth.cancel(); // stop any previous speech

  const message = response.accessibility.needs_clarification
    ? response.accessibility.clarification_question ??
      "Could you repeat that?"
    : `I understood. ${response.accessibility.clean_transcript}`;

  const utterance = new SpeechSynthesisUtterance(message);

  const voices = synth.getVoices();

  // Prefer premium sounding voices
  const preferred =
    voices.find(v => v.name.includes("Samantha")) ||
    voices.find(v => v.name.includes("Google US English")) ||
    voices.find(v => v.name.includes("Microsoft")) ||
    voices.find(v => v.lang.startsWith("en"));

  if (preferred) {
    utterance.voice = preferred;
  }

  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  synth.speak(utterance);
}