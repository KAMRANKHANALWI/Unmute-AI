import json
import logging

from openai import OpenAI

from app.core.config import OPENAI_API_KEY
from app.prompts.accessibility_prompt import ACCESSIBILITY_SYSTEM_PROMPT
from app.schemas.accessibility import AccessibilityResult

from .base_provider import BaseLLMProvider

logger = logging.getLogger(__name__)


class OpenAIProvider(BaseLLMProvider):

    def __init__(self):
        self.client = OpenAI(api_key=OPENAI_API_KEY)

        logger.info("Using OpenAI Provider")

    async def analyze(
        self,
        transcript: str,
    ):

        completion = self.client.chat.completions.create(
            model="gpt-4.1-mini",  # Fast + inexpensive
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

        logger.info("OpenAI Raw Response:\n%s", content)

        try:

            data = json.loads(content)

            return AccessibilityResult(**data)

        except json.JSONDecodeError:

            logger.exception("Failed to parse JSON returned by OpenAI.")

            raise RuntimeError("OpenAI returned invalid JSON.")

        except Exception:

            logger.exception("Failed to validate AccessibilityResult.")

            raise
