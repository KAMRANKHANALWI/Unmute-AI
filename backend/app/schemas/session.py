from pydantic import BaseModel


class SessionStatus(BaseModel):
    active: bool
    ended: bool