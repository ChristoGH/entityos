"""
Document management routes.
Core Phase 1 module: upload, classify, store, retrieve, brief.
"""

from fastapi import APIRouter, Depends, UploadFile, File
from app.core.security import get_current_user, require_roles, CurrentUser

router = APIRouter()


@router.get("/")
async def list_documents(user: CurrentUser = Depends(get_current_user)):
    """
    List documents the current user is allowed to see.
    Applies role-based and team-based visibility filtering.
    """
    # TODO: Query documents filtered by user's roles and team memberships
    # TODO: Never return documents outside the user's visibility scope
    return {"documents": [], "total": 0}


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    user: CurrentUser = Depends(require_roles(["manager", "maintainer", "superUser"])),
):
    """
    Upload a document. Triggers auto-classification and briefing generation.

    Flow:
    1. Validate file type and size
    2. Upload binary to Cloud Storage (raw/{teamId}/{docId}/{filename})
    3. Create document metadata record (status: uploaded)
    4. Trigger classification service (async or inline)
    5. Generate AI briefing (async or inline)
    6. Update status: classified
    7. Write audit log
    """
    # TODO: Implement upload flow
    return {
        "documentId": "doc_placeholder",
        "status": "uploaded",
        "filename": file.filename,
    }


@router.get("/{document_id}")
async def get_document(document_id: str, user: CurrentUser = Depends(get_current_user)):
    """Get document metadata and briefing."""
    # TODO: Load document, verify user has visibility access
    return {"documentId": document_id}


@router.get("/{document_id}/briefing")
async def get_document_briefing(document_id: str, user: CurrentUser = Depends(get_current_user)):
    """
    Get the role-specific briefing for a document.
    Returns different content based on the user's role:
    - Member: "What this means for you"
    - Manager: "What action you need to take"
    - Maintainer: "What changed and what to update"
    - Super User: "Governance and compliance summary"
    """
    # TODO: Load briefing, select role-appropriate version
    return {
        "documentId": document_id,
        "briefing": None,
        "role": user.roles[0] if user.roles else "member",
    }


@router.get("/{document_id}/download")
async def download_document(document_id: str, user: CurrentUser = Depends(get_current_user)):
    """Generate a signed download URL for the document binary."""
    # TODO: Verify access, generate signed URL from Cloud Storage
    return {"downloadUrl": None}


@router.patch("/{document_id}")
async def update_document_metadata(
    document_id: str,
    user: CurrentUser = Depends(require_roles(["manager", "maintainer", "superUser"])),
):
    """Update document classification, tags, visibility, or status."""
    # TODO: Update metadata, write audit log
    return {"documentId": document_id, "status": "updated"}


@router.post("/{document_id}/acknowledge")
async def acknowledge_document(document_id: str, user: CurrentUser = Depends(get_current_user)):
    """
    Record that the current user has read and acknowledged this document.
    Creates an acknowledgement record with timestamp for audit.
    """
    # TODO: Create acknowledgement record
    # TODO: Write audit log
    return {
        "documentId": document_id,
        "userId": user.uid,
        "status": "acknowledged",
    }


@router.get("/{document_id}/acknowledgements")
async def get_acknowledgement_status(
    document_id: str,
    user: CurrentUser = Depends(require_roles(["manager", "maintainer", "superUser"])),
):
    """Get who has and hasn't acknowledged a document."""
    # TODO: Load acknowledgement records, compare against target audience
    return {
        "documentId": document_id,
        "acknowledged": [],
        "pending": [],
    }
