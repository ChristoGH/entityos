"""
Pydantic schemas for request/response validation.
"""

from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum


# --- Enums ---

class DocumentStatus(str, Enum):
    UPLOADED = "uploaded"
    CLASSIFIED = "classified"
    CHUNKED = "chunked"
    EMBEDDED = "embedded"
    INDEXED = "indexed"
    PUBLISHED = "published"


class FeatureStatus(str, Enum):
    ACTIVE = "active"
    TEASED = "teased"
    COMING_SOON = "coming_soon"


# --- Users ---

class UserProfile(BaseModel):
    uid: str
    email: str
    display_name: str = ""
    roles: List[str] = ["member"]
    team_ids: List[str] = []
    status: str = "active"
    last_seen_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


class UserRoleUpdate(BaseModel):
    roles: List[str]


# --- Teams ---

class TeamCreate(BaseModel):
    name: str
    description: str = ""
    visibility: str = "private"


class TeamResponse(BaseModel):
    id: str
    name: str
    description: str
    manager_ids: List[str] = []
    member_count: int = 0


# --- Documents ---

class DocumentUpload(BaseModel):
    team_id: str
    title: Optional[str] = None
    tags: List[str] = []
    visibility_scope: List[str] = ["member", "manager", "maintainer", "superUser"]


class DocumentResponse(BaseModel):
    id: str
    title: str
    filename: str
    storage_path: str
    uploaded_by: str
    team_id: str
    classification: Optional[Dict[str, Any]] = None
    tags: List[str] = []
    visibility_scope: List[str] = []
    status: DocumentStatus = DocumentStatus.UPLOADED
    version: int = 1
    supersedes_document_id: Optional[str] = None
    requires_acknowledgement_from_roles: List[str] = []
    briefings: Dict[str, Any] = {}
    created_at: datetime
    updated_at: datetime


class DocumentBriefing(BaseModel):
    title: str
    summary: str
    actions: List[str] = []
    key_dates: List[str] = []
    affects_you: bool = True


class AcknowledgementRecord(BaseModel):
    document_id: str
    user_id: str
    acknowledged_at: datetime


# --- Messaging (Phase 3) ---

class AudienceFilter(BaseModel):
    roles: Optional[List[str]] = None
    team_ids: Optional[List[str]] = None
    user_ids: Optional[List[str]] = None
    status: List[str] = ["active"]


class MessageSend(BaseModel):
    subject: str
    body: str
    audience_type: str = "filtered_users"
    audience_filters: AudienceFilter


# --- Search (Phase 2) ---

class SearchQuery(BaseModel):
    query: str
    filters: Optional[Dict[str, Any]] = None
    limit: int = 10


class SearchResult(BaseModel):
    document_id: str
    chunk_id: Optional[str] = None
    title: str
    snippet: str
    score: float
    document_type: Optional[str] = None
    team_id: Optional[str] = None


# --- Dashboard ---

class DashboardResponse(BaseModel):
    whats_new: List[DocumentResponse] = []
    needs_attention: List[DocumentResponse] = []
    recent_messages: List[Dict[str, Any]] = []
    team_summaries: List[Dict[str, Any]] = []
