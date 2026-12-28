"""
Configuration and Environment Settings for SchoolWatch AI Backend
Handles Firebase credentials, AI API keys, and CORS configurations.
"""

import os
from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    PROJECT_NAME: str = "SchoolWatch AI Backend"
    API_V1_PREFIX: str = "/api"
    ENV: str = os.getenv("ENV", "development")

    # Allowed CORS Origins
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:8000",
        "http://localhost:5500",
        "http://127.0.0.1:8000",
        "http://127.0.0.1:5500"
    ]

    # AI Configuration (Phase 4)
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "demo") # "gemini", "openai", or "demo"
    AI_API_KEY: str = os.getenv("AI_API_KEY", "")

    # Firebase Firestore (Phase 3)
    FIREBASE_PROJECT_ID: str = os.getenv("FIREBASE_PROJECT_ID", "schoolwatch-ai-demo")
    FIREBASE_CREDENTIALS_PATH: str = os.getenv("FIREBASE_CREDENTIALS_PATH", "")

    class Config:
        case_sensitive = True


settings = Settings()
