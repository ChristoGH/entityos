"""
Application configuration.
Loaded from environment variables with sensible defaults.
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings loaded from environment."""

    # App
    APP_NAME: str = "EntityOS API"
    DEBUG: bool = False
    LOG_LEVEL: str = "INFO"

    # CORS — includes localhost for dev, Tauri and Capacitor origins
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:5173",       # Vite dev
        "http://localhost:3000",       # Alt dev
        "tauri://localhost",           # Tauri desktop app
        "capacitor://localhost",       # Capacitor mobile
        "https://localhost",           # Capacitor iOS
    ]

    # Firebase
    FIREBASE_PROJECT_ID: str = ""
    FIREBASE_SERVICE_ACCOUNT_PATH: str = ""

    # Database — PostgreSQL recommended over Firestore
    DATABASE_URL: str = ""
    # Firestore fallback (if using Firestore instead)
    FIRESTORE_PROJECT_ID: str = ""

    # Google Cloud Storage
    GCS_BUCKET_NAME: str = "entityos-docs"
    GCS_PROJECT_ID: str = ""

    # Qdrant (Phase 2)
    QDRANT_URL: str = ""
    QDRANT_API_KEY: str = ""
    QDRANT_COLLECTION: str = "entityos_documents"

    # AI / Embeddings (Phase 1 for classification, Phase 2 for vectors)
    ANTHROPIC_API_KEY: str = ""
    EMBEDDING_MODEL: str = "text-embedding-3-small"
    EMBEDDING_PROVIDER: str = "openai"
    OPENAI_API_KEY: str = ""

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
