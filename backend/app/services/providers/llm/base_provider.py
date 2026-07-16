from abc import ABC, abstractmethod


class BaseLLMProvider(ABC):

    @abstractmethod
    async def analyze(
        self,
        transcript: str,
    ):
        pass
