from abc import ABC, abstractmethod

from app.schemas.message import ChatMessage


class BaseLLMProvider(ABC):

    @abstractmethod
    async def generate(
        self,
        system_prompt: str,
        messages: list[ChatMessage],
        response_format: dict | None = None,
    ) -> str:
        pass
