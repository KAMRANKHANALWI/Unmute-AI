from openai import OpenAI

from app.core.config import OPENAI_API_KEY
from .base_provider import BaseSpeechProvider


class OpenAIProvider(BaseSpeechProvider):

    def __init__(self):
        self.client = OpenAI(api_key=OPENAI_API_KEY)

    async def transcribe(self, audio_file):
        transcript = self.client.audio.transcriptions.create(
            model="gpt-4o-mini-transcribe",
            file=audio_file
        )

        return transcript.text