"""
EntityOS API
============
FastAPI backend for EntityOS.
Handles auth, documents, teams, search, chat, messaging, and admin.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.logging import setup_logging
from app.api.routes import (
    auth,
    users,
    teams,
    documents,
    ingestion,
    search,
    chat,
    messaging,
    admin,
    health,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events."""
    setup_logging()
    # TODO: Initialize Firebase Admin SDK
    # TODO: Initialize database connection pool
    # TODO: Initialize Cloud Storage client
    # TODO: Initialize Qdrant client (Phase 2)
    yield
    # Cleanup
    # TODO: Close connection pools


app = FastAPI(
    title=settings.APP_NAME,
    version="0.1.0",
    description="EntityOS — the operating system for organisations",
    lifespan=lifespan,
)

# CORS — configured for web, desktop (Tauri), and mobile (Capacitor)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(health.router, tags=["health"])
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(teams.router, prefix="/teams", tags=["teams"])
app.include_router(documents.router, prefix="/documents", tags=["documents"])
app.include_router(ingestion.router, prefix="/ingestion", tags=["ingestion"])
app.include_router(search.router, prefix="/search", tags=["search"])
app.include_router(chat.router, prefix="/chat", tags=["chat"])
app.include_router(messaging.router, prefix="/messaging", tags=["messaging"])
app.include_router(admin.router, prefix="/admin", tags=["admin"])
