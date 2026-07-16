from abc import ABC, abstractmethod


class BaseSpeechProvider(ABC):
    """
    Every Speech-to-Text provider must implement this method.
    """

    @abstractmethod
    async def transcribe(self, audio_file):
        pass