from fastapi import APIRouter, File, UploadFile

from app.services.speech_service import speech_service
from app.services.accessibility_service import accessibility_service
from app.schemas.response import VoiceProcessResponse

router = APIRouter(prefix="/api/voice", tags=["Voice"])


@router.post("/process", response_model=VoiceProcessResponse)
async def process_voice(audio: UploadFile = File(...)):

    # Step 1: Speech-to-Text
    speech = await speech_service.transcribe(audio.file)

    # Step 2: Accessibility Analysis
    analysis = await accessibility_service.analyze(speech.raw_transcript)

    # Step 3: Return both
    return VoiceProcessResponse(
        filename=audio.filename, speech=speech, accessibility=analysis
    )
