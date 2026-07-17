from fastapi import APIRouter, File, UploadFile

from app.schemas.response import VoiceProcessResponse
from app.services.accessibility_service import accessibility_service
from app.services.conversation_service import conversation_service
from app.services.speech_service import speech_service

router = APIRouter(prefix="/api/voice", tags=["Voice"])


@router.post("/process", response_model=VoiceProcessResponse,)
async def process_voice(
    audio: UploadFile = File(...),
    session_id: str | None = None,
):

    # Create a new session if the client doesn't send one
    if session_id is None or not conversation_service.has_session(session_id):
        session_id = conversation_service.create_session()

    # Step 1: Speech-to-Text
    speech = await speech_service.transcribe(audio.file)

    # Step 2: Accessibility Analysis
    analysis = await accessibility_service.analyze(
        session_id=session_id,
        transcript=speech.raw_transcript,
    )

    # Step 3: Return everything
    return {
        "session_id": session_id,
        "filename": audio.filename,
        "speech": speech,
        "accessibility": analysis,
    }