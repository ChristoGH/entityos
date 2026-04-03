"""
Document ingestion pipeline routes. Phase 2.
Handles: extract → chunk → embed → index in Qdrant.
"""

from fastapi import APIRouter, Depends
from app.core.security import require_roles

router = APIRouter()


@router.post("/{document_id}/process")
async def trigger_ingestion(
    document_id: str,
    user=Depends(require_roles(["maintainer", "superUser"])),
):
    """Trigger the full ingestion pipeline for a document."""
    # TODO Phase 2: Extract text → chunk → embed → push to Qdrant
    return {"documentId": document_id, "status": "queued"}


@router.get("/{document_id}/status")
async def get_ingestion_status(
    document_id: str,
    user=Depends(require_roles(["maintainer", "superUser"])),
):
    """Check ingestion pipeline status for a document."""
    return {
        "documentId": document_id,
        "stages": {
            "extracted": False,
            "chunked": False,
            "embedded": False,
            "indexed": False,
        },
    }
