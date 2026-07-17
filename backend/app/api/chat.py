from fastapi import APIRouter
from pydantic import BaseModel

from app.services.conversation_ai_service import conversation_ai_service
from app.services.conversation_service import conversation_service

router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"],
)


class ChatRequest(BaseModel):
    session_id: str | None = None
    message: str


class ChatResponse(BaseModel):
    session_id: str
    reply: str


@router.post("", response_model=ChatResponse)
async def chat(request: ChatRequest):

    session_id = request.session_id

    if session_id is None or not conversation_service.has_session(session_id):
        session_id = conversation_service.create_session()

    conversation_service.add_user_message(
        session_id=session_id,
        message=request.message,
    )

    reply = await conversation_ai_service.chat(
        session_id=session_id,
    )

    return ChatResponse(
        session_id=session_id,
        reply=reply,
    )
