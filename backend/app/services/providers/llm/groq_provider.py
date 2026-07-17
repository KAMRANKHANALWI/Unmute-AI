import logging

from groq import Groq

from app.core.config import GROQ_API_KEY
from app.schemas.message import ChatMessage

from .base_provider import BaseLLMProvider

logger = logging.getLogger(__name__)


class GroqProvider(BaseLLMProvider):

    def __init__(self):
        self.client = Groq(api_key=GROQ_API_KEY)
        logger.info("Using Groq Provider")

    async def generate(
        self,
        system_prompt: str,
        messages: list[ChatMessage],
        response_format: dict | None = None,
    ) -> str:

        groq_messages = [
            {
                "role": "system",
                "content": system_prompt,
            }
        ]

        groq_messages.extend(
            [
                {
                    "role": message.role,
                    "content": message.content,
                }
                for message in messages
            ]
        )

        request = {
            "model": "llama-3.3-70b-versatile",
            "temperature": 0,
            "messages": groq_messages,
        }

        if response_format is not None:
            request["response_format"] = response_format

        completion = self.client.chat.completions.create(**request)

        content = completion.choices[0].message.content or ""

        logger.info("========== RAW GROQ RESPONSE ==========")
        logger.info(repr(content))
        logger.info("=======================================")

        return content
