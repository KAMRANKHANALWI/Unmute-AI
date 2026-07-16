from app.services.providers.speech.provider_factory import ProviderFactory


class SpeechService:

    def __init__(self):
        self.provider = ProviderFactory.get_provider()

    async def transcribe(self, audio_file):
        return await self.provider.transcribe(audio_file)


speech_service = SpeechService()
