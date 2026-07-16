import os


class ProviderFactory:

    _provider = None

    @classmethod
    def get_provider(cls):

        if cls._provider is not None:
            return cls._provider

        provider = os.getenv("STT_PROVIDER", "faster-whisper")

        if provider == "openai":
            from .openai_provider import OpenAIProvider

            cls._provider = OpenAIProvider()

        elif provider == "faster-whisper":
            from .faster_whisper_provider import FasterWhisperProvider

            cls._provider = FasterWhisperProvider()

        else:
            raise ValueError(f"Unsupported provider: {provider}")

        return cls._provider
