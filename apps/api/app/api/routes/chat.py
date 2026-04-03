"""Chat / AI Assistant routes. Phase 2 — RAG over permitted documents."""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user, CurrentUser

router = APIRouter()


@router.post("/sessions")
async def create_chat_session(user: CurrentUser = Depends(get_current_user)):
    """Create a new chat session."""
    # TODO Phase 2: Create session record
    return {"sessionId": "", "status": "created"}


@router.get("/sessions")
async def list_chat_sessions(user: CurrentUser = Depends(get_current_user)):
    """List the current user's chat sessions."""
    return {"sessions": []}


@router.post("/sessions/{session_id}/messages")
async def send_chat_message(session_id: str, user: CurrentUser = Depends(get_current_user)):
    """
    Send a message in a chat session. Returns AI response with citations.

    Flow:
    1. Embed the user's question
    2. Retrieve relevant chunks from Qdrant (scoped to user's permissions)
    3. Build prompt with retrieved context
    4. Generate response with citations
    5. Log the interaction for audit
    6. Deny response if user lacks entitlement to source documents
    """
    # TODO Phase 2: Implement RAG chat
    return {
        "sessionId": session_id,
        "response": "",
        "citations": [],
    }
