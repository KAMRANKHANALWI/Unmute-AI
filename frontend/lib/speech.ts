export function speak(text: string) {
  const synth = window.speechSynthesis;

  // Stop any speech already in progress
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const voices = synth.getVoices();

  // Prefer higher quality English voices
  const preferred =
    voices.find((v) => v.name.includes("Samantha")) ||
    voices.find((v) => v.name.includes("Google US English")) ||
    voices.find((v) => v.name.includes("Microsoft")) ||
    voices.find((v) => v.lang.startsWith("en"));

  if (preferred) {
    utterance.voice = preferred;
  }

  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  synth.speak(utterance);
}