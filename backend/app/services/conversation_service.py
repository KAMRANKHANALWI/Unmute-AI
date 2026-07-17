import uuid

from app.schemas.message import ChatMessage


class ConversationService:

    def __init__(self):
        # session_id -> list[ChatMessage]
        self.sessions: dict[str, list[ChatMessage]] = {}

    def create_session(self) -> str:
        session_id = str(uuid.uuid4())

        self.sessions[session_id] = []

        return session_id

    def has_session(self, session_id: str) -> bool:
        return session_id in self.sessions

    def add_user_message(
        self,
        session_id: str,
        message: str,
    ):

        self.sessions[session_id].append(
            ChatMessage(
                role="user",
                content=message,
            )
        )

    def add_ai_message(
        self,
        session_id: str,
        message: str,
    ):

        self.sessions[session_id].append(
            ChatMessage(
                role="assistant",
                content=message,
            )
        )

    def get_history(
        self,
        session_id: str,
    ):

        return self.sessions.get(session_id, [])

    def clear(
        self,
        session_id: str,
    ):

        self.sessions.pop(session_id, None)


conversation_service = ConversationService()