"""
Security: Firebase token verification and RBAC enforcement.

This is the backend's source of truth for permissions.
Never trust the client for authorization decisions.
"""

from typing import List, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# TODO: import firebase_admin
# TODO: from firebase_admin import auth as firebase_auth

security_scheme = HTTPBearer()


class CurrentUser:
    """Represents the authenticated and authorized user."""

    def __init__(
        self,
        uid: str,
        email: str,
        roles: List[str],
        team_ids: List[str],
        display_name: str = "",
    ):
        self.uid = uid
        self.email = email
        self.roles = roles
        self.team_ids = team_ids
        self.display_name = display_name

    def has_role(self, role: str) -> bool:
        return role in self.roles

    def has_any_role(self, roles: List[str]) -> bool:
        return any(r in self.roles for r in roles)

    def is_super_user(self) -> bool:
        return "superUser" in self.roles

    def can_access_team(self, team_id: str) -> bool:
        return self.is_super_user() or team_id in self.team_ids


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security_scheme),
) -> CurrentUser:
    """
    Verify Firebase ID token and load user permissions.

    Flow:
    1. Verify JWT with Firebase Admin SDK
    2. Extract uid and custom claims
    3. Load full role/team data from database
    4. Return CurrentUser object
    """
    token = credentials.credentials

    try:
        # TODO: Replace with actual Firebase verification
        # decoded = firebase_auth.verify_id_token(token)
        # uid = decoded["uid"]
        # email = decoded.get("email", "")

        # Placeholder for development
        uid = "dev-user-001"
        email = "dev@example.com"

        # TODO: Load from database
        # user_record = await user_service.get_user(uid)
        # roles = user_record.roles
        # team_ids = user_record.team_ids

        roles = ["member"]
        team_ids = []
        display_name = "Dev User"

        return CurrentUser(
            uid=uid,
            email=email,
            roles=roles,
            team_ids=team_ids,
            display_name=display_name,
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid authentication: {str(e)}",
        )


def require_roles(allowed_roles: List[str]):
    """
    Dependency that enforces role-based access.

    Usage:
        @router.get("/admin/users", dependencies=[Depends(require_roles(["superUser"]))])
    """

    async def role_checker(user: CurrentUser = Depends(get_current_user)):
        if not user.has_any_role(allowed_roles):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions",
            )
        return user

    return role_checker


def require_team_access(team_id_param: str = "team_id"):
    """
    Dependency that enforces team-level access.
    Extracts team_id from path parameters.
    """

    async def team_checker(
        team_id: str,
        user: CurrentUser = Depends(get_current_user),
    ):
        if not user.can_access_team(team_id):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="No access to this team",
            )
        return user

    return team_checker
