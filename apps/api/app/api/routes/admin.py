"""Admin routes. User management, roles, audit, system settings."""

from fastapi import APIRouter, Depends
from app.core.security import require_roles

router = APIRouter()


@router.get("/dashboard")
async def admin_dashboard(user=Depends(require_roles(["superUser"]))):
    """Admin overview: user count, document count, recent activity."""
    # TODO: Aggregate stats
    return {
        "totalUsers": 0,
        "totalDocuments": 0,
        "totalTeams": 0,
        "recentActivity": [],
    }


@router.get("/audit")
async def get_audit_log(user=Depends(require_roles(["superUser"]))):
    """Query the audit log. Supports filtering by actor, action, resource, date range."""
    # TODO: Query audit logs with filters
    return {"logs": [], "total": 0}


@router.get("/settings")
async def get_system_settings(user=Depends(require_roles(["superUser"]))):
    """Get current system configuration."""
    return {"settings": {}}


@router.patch("/settings")
async def update_system_settings(user=Depends(require_roles(["superUser"]))):
    """Update system configuration."""
    # TODO: Update settings, write audit log
    return {"status": "updated"}
