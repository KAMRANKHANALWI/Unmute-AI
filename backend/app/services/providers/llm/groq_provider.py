import json
import logging
import re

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

    async def analyze(self, transcript: str) -> AccessibilityResult:

        completion = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            # model="llama-3.1-8b-instant",
            temperature=0,
            response_format={"type": "json_object"},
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

        content = completion.choices[0].message.content or ""

        logger.info("========== RAW GROQ RESPONSE ==========")
        logger.info(repr(content))
        logger.info("=======================================")

        try:

            # Extract JSON even if wrapped in markdown
            match = re.search(r"\{.*\}", content, re.DOTALL)

            if not match:
                raise RuntimeError("No JSON object found in Groq response.")

            json_string = match.group()

            data = json.loads(json_string)

            result = AccessibilityResult(**data)

            logger.info("AccessibilityResult validated successfully.")

            return result

        except json.JSONDecodeError:

            logger.exception("Failed to decode JSON returned by Groq.")

            raise RuntimeError("Groq returned malformed JSON.")

        except Exception:

            logger.exception("Failed to validate AccessibilityResult.")

            raise
