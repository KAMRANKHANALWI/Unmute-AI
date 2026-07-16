import os
import shutil
import tempfile

from faster_whisper import WhisperModel

from .base_provider import BaseSpeechProvider
from app.schemas.voice import SpeechResult


class FasterWhisperProvider(BaseSpeechProvider):

    def __init__(self):
        print("Loading Faster Whisper model...")

        self.model = WhisperModel("base", device="cpu", compute_type="int8")

        print("Model loaded successfully!")
        print("Using Faster Whisper Provider")

    async def transcribe(self, audio_file):

        # Save uploaded audio into a temporary file
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp_file:
            shutil.copyfileobj(audio_file, temp_file)
            temp_path = temp_file.name

        try:
            segments, info = self.model.transcribe(temp_path)

            transcript = " ".join(segment.text.strip() for segment in segments)

            return SpeechResult(
                provider="faster-whisper",
                language=info.language,
                language_probability=round(info.language_probability, 2),
                raw_transcript=transcript.strip(),
            )

        finally:
            # Clean up the temporary file
            os.remove(temp_path)
