import json
import logging

from groq import Groq

from app.core.config import GROQ_API_KEY
from app.prompts.accessibility_prompt import ACCESSIBILITY_SYSTEM_PROMPT
from app.schemas.accessibility import AccessibilityResult

from .base_provider import BaseLLMProvider

logger = logging.getLogger(__name__)


class GroqProvider(BaseLLMProvider):

    def __init__(self):
        self.client = Groq(api_key=GROQ_API_KEY)

        logger.info("Using Groq Provider")

    async def analyze(
        self,
        transcript: str,
    ):

        completion = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            # model="llama-3.1-8b-instant",
            temperature=0,
            messages=[
                {
                    "role": "system",
                    "content": ACCESSIBILITY_SYSTEM_PROMPT,
                },
                {
                    "role": "user",
                    "content": f"Analyze this speech transcript:\n\n{transcript}",
                },
            ],
        )

        content = completion.choices[0].message.content

        logger.info("Groq Raw Response:\n%s", content)

        try:

            data = json.loads(content)

            return AccessibilityResult(**data)

        except json.JSONDecodeError:

            logger.exception("Failed to parse JSON returned by Groq.")

            raise RuntimeError("Groq returned invalid JSON.")

        except Exception:

            logger.exception("Failed to validate AccessibilityResult.")

            raise
