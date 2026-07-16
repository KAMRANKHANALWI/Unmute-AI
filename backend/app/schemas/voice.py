from pydantic import BaseModel


class SpeechResult(BaseModel):
    provider: str
    language: str
    language_probability: float
    raw_transcript: str