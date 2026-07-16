import os


class LLMProviderFactory:

    _provider = None

    @classmethod
    def get_provider(cls):

        if cls._provider is not None:
            return cls._provider

        provider = os.getenv("LLM_PROVIDER", "groq")

        if provider == "groq":
            from .groq_provider import GroqProvider

            cls._provider = GroqProvider()

        elif provider == "openai":
            from .openai_provider import OpenAIProvider

            cls._provider = OpenAIProvider()

        elif provider == "gemini":
            from .gemini_provider import GeminiProvider

            cls._provider = GeminiProvider()

        else:
            raise ValueError(f"Unsupported provider: {provider}")

        return cls._provider
