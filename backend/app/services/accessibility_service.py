from app.services.providers.llm.provider_factory import (
    LLMProviderFactory,
)


class AccessibilityService:

    def __init__(self):

        self.provider = LLMProviderFactory.get_provider()

    async def analyze(
        self,
        transcript: str,
    ):

        return await self.provider.analyze(transcript)


accessibility_service = AccessibilityService()
