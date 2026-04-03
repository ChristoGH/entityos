"""Team management routes."""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user, require_roles, CurrentUser

router = APIRouter()


@router.get("/")
async def list_teams(user: CurrentUser = Depends(get_current_user)):
    """List teams visible to the current user."""
    # TODO: Filter by user's team memberships, show all for superUser
    return {"teams": [], "total": 0}


@router.post("/")
async def create_team(user: CurrentUser = Depends(require_roles(["superUser"]))):
    """Create a new team."""
    # TODO: Create team record
    # TODO: Write audit log
    return {"status": "created"}


@router.get("/{team_id}")
async def get_team(team_id: str, user: CurrentUser = Depends(get_current_user)):
    """Get team details."""
    # TODO: Check access, load team
    return {"teamId": team_id}


@router.get("/{team_id}/members")
async def list_team_members(team_id: str, user: CurrentUser = Depends(get_current_user)):
    """List members of a team."""
    # TODO: Check access, load members
    return {"members": [], "total": 0}


@router.post("/{team_id}/members")
async def add_team_member(
    team_id: str,
    user: CurrentUser = Depends(require_roles(["manager", "maintainer", "superUser"])),
):
    """Add a member to a team."""
    # TODO: Add member, write audit log
    return {"status": "added"}
