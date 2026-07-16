from pydantic import BaseModel
from app.schemas.enums import IntentType


class AccessibilityResult(BaseModel):
    original_transcript: str

    clean_transcript: str

    intent: IntentType

    confidence_score: float

    needs_clarification: bool

    clarification_question: str | None = None
