import json
import re

from app.prompts.accessibility_prompt import ACCESSIBILITY_SYSTEM_PROMPT
from app.schemas.accessibility import AccessibilityResult
from app.services.conversation_service import conversation_service
from app.services.providers.llm.provider_factory import LLMProviderFactory


class AccessibilityService:

    def __init__(self):
        self.provider = LLMProviderFactory.get_provider()

    async def analyze(
        self,
        session_id: str,
        transcript: str,
    ) -> AccessibilityResult:

        conversation_service.add_user_message(
            session_id=session_id,
            message=transcript,
        )

        messages = conversation_service.get_history(
            session_id=session_id,
        )

        raw_response = await self.provider.generate(
            system_prompt=ACCESSIBILITY_SYSTEM_PROMPT,
            messages=messages,
            response_format={"type": "json_object"},
        )

        match = re.search(r"\{.*\}", raw_response, re.DOTALL)

        if not match:
            raise RuntimeError("No JSON object found in LLM response.")

        data = json.loads(match.group())

        result = AccessibilityResult(**data)

        assistant_message = (
            result.clarification_question
            if result.needs_clarification
            else f"I understood: {result.clean_transcript}"
        )

        conversation_service.add_ai_message(
            session_id=session_id,
            message=assistant_message,
        )

        return result


accessibility_service = AccessibilityService()