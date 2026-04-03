"""Messaging and distribution routes. Phase 3."""

from fastapi import APIRouter, Depends
from app.core.security import require_roles

router = APIRouter()


# --- Distribution (publish content to audiences) ---

@router.post("/distribute")
async def distribute_document(user=Depends(require_roles(["manager", "maintainer", "superUser"]))):
    """
    Publish a document to a target audience.
    Separate from messaging — distribution makes content available,
    messaging communicates about it.
    """
    # TODO Phase 3: Resolve audience, create distribution record, write audit
    return {"status": "distributed"}


@router.get("/distributions")
async def list_distributions(user=Depends(require_roles(["manager", "maintainer", "superUser"]))):
    """List distribution history."""
    return {"distributions": []}


# --- Messaging (send communications) ---

@router.post("/send")
async def send_message(user=Depends(require_roles(["manager", "maintainer", "superUser"]))):
    """
    Send a targeted message to a scoped audience.
    Audience resolution supports: roles, teams, explicit user lists, or combinations.

    Example targeting:
    - All managers in Team A
    - All members whose permissions changed
    - All maintainers about a policy update
    """
    # TODO Phase 3: Resolve audience, create message records, deliver
    return {"status": "sent", "messageId": ""}


@router.get("/inbox")
async def get_inbox(user=Depends(require_roles(["member", "manager", "maintainer", "superUser"]))):
    """Get the current user's messages."""
    return {"messages": [], "unread": 0}


@router.get("/campaigns")
async def list_campaigns(user=Depends(require_roles(["manager", "superUser"]))):
    """List sent message campaigns with delivery status."""
    return {"campaigns": []}
