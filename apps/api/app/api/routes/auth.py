"""
Auth routes.
Firebase handles actual authentication on the client side.
These endpoints handle token exchange, session setup, and profile sync.
"""

from fastapi import APIRouter, Depends
from app.core.security import get_current_user, CurrentUser

router = APIRouter()


@router.post("/verify")
async def verify_token(user: CurrentUser = Depends(get_current_user)):
    """Verify a Firebase ID token and return the user's profile and permissions."""
    return {
        "uid": user.uid,
        "email": user.email,
        "displayName": user.display_name,
        "roles": user.roles,
        "teamIds": user.team_ids,
    }


@router.post("/register")
async def register_user(user: CurrentUser = Depends(get_current_user)):
    """
    Called after first Firebase sign-in.
    Creates the user record in the database with default role.
    """
    # TODO: Check if user exists in DB
    # TODO: If not, create with default "member" role
    # TODO: Return created user profile
    return {
        "uid": user.uid,
        "email": user.email,
        "roles": ["member"],
        "status": "created",
    }
