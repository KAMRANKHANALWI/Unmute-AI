from pydantic import BaseModel

from app.schemas.accessibility import AccessibilityResult
from app.schemas.voice import SpeechResult


class VoiceProcessResponse(BaseModel):

    filename: str

    speech: SpeechResult

    accessibility: AccessibilityResult
