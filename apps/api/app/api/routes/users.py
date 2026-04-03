"""User management routes."""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user, require_roles, CurrentUser

router = APIRouter()


@router.get("/me")
async def get_my_profile(user: CurrentUser = Depends(get_current_user)):
    """Get the current user's profile."""
    return {
        "uid": user.uid,
        "email": user.email,
        "displayName": user.display_name,
        "roles": user.roles,
        "teamIds": user.team_ids,
    }


@router.get("/")
async def list_users(user: CurrentUser = Depends(require_roles(["manager", "maintainer", "superUser"]))):
    """List users visible to the current user's scope."""
    # TODO: Filter by team access for managers, show all for superUser
    return {"users": [], "total": 0}


@router.get("/{user_id}")
async def get_user(user_id: str, user: CurrentUser = Depends(require_roles(["manager", "superUser"]))):
    """Get a specific user's profile."""
    # TODO: Load from database, check team access
    return {"uid": user_id}


@router.patch("/{user_id}/roles")
async def update_user_roles(
    user_id: str,
    user: CurrentUser = Depends(require_roles(["superUser"])),
):
    """Assign roles to a user. Super users only."""
    # TODO: Update roles in database
    # TODO: Update Firebase custom claims
    # TODO: Write audit log
    return {"uid": user_id, "status": "roles_updated"}
