from app.prompts.conversation_prompt import CONVERSATION_SYSTEM_PROMPT
from app.services.conversation_service import conversation_service
from app.services.providers.llm.provider_factory import LLMProviderFactory


class ConversationAIService:

    def __init__(self):
        self.provider = LLMProviderFactory.get_provider()

    async def chat(
        self,
        session_id: str,
    ) -> str:

        messages = conversation_service.get_history(
            session_id=session_id,
        )

        reply = await self.provider.generate(
            system_prompt=CONVERSATION_SYSTEM_PROMPT,
            messages=messages,
        )

        conversation_service.add_ai_message(
            session_id=session_id,
            message=reply,
        )

        return reply


conversation_ai_service = ConversationAIService()