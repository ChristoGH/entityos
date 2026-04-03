"""Search routes. Phase 2 — semantic search via Qdrant."""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user, CurrentUser

router = APIRouter()


@router.post("/")
async def search_documents(user: CurrentUser = Depends(get_current_user)):
    """
    Search documents using semantic + metadata filters.
    ALWAYS scoped to user's permissions — never returns unauthorized content.

    Query flow:
    1. Build metadata filter from user's roles and team memberships
    2. Embed the query text
    3. Search Qdrant with filter + vector
    4. Return results with document references
    """
    # TODO Phase 2: Implement scoped vector search
    return {"results": [], "query": "", "total": 0}
