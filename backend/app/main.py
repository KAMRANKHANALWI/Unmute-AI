from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.voice import router as voice_router

app = FastAPI(
    title="Unmute AI API",
    description="GenAI-powered vocal accessibility assistant",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(voice_router)


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "Unmute AI API"}
