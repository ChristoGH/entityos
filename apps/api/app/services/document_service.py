"""
Document service.
Handles document CRUD, classification triggering, and briefing generation.
"""

from typing import Optional, List, Dict, Any
from datetime import datetime, timezone


class DocumentService:
    """
    Core document operations.
    Keeps business logic separate from route handlers and storage details.
    """

    def __init__(self, storage_service, classification_service, audit_service):
        self.storage = storage_service
        self.classifier = classification_service
        self.audit = audit_service

    async def create_document(
        self,
        file_bytes: bytes,
        filename: str,
        team_id: str,
        uploaded_by: str,
        content_type: str,
    ) -> Dict[str, Any]:
        """
        Full upload flow:
        1. Upload binary to Cloud Storage
        2. Create metadata record
        3. Trigger auto-classification
        4. Generate AI briefing
        5. Return document record
        """
        document_id = self._generate_id()
        storage_path = f"raw/{team_id}/{document_id}/{filename}"

        # Step 1: Store file
        # TODO: await self.storage.upload(storage_path, file_bytes, content_type)

        # Step 2: Create metadata
        document = {
            "id": document_id,
            "title": filename,
            "filename": filename,
            "storagePath": storage_path,
            "uploadedBy": uploaded_by,
            "teamId": team_id,
            "classification": None,
            "tags": [],
            "visibilityScope": ["member", "manager", "maintainer", "superUser"],
            "status": "uploaded",
            "version": 1,
            "supersedesDocumentId": None,
            "requiresAcknowledgementFromRoles": [],
            "triggeredByDocumentId": None,
            "briefings": {},
            "createdAt": datetime.now(timezone.utc).isoformat(),
            "updatedAt": datetime.now(timezone.utc).isoformat(),
        }

        # TODO: Save to database

        # Step 3: Classify
        # classification = await self.classifier.classify(file_bytes, filename)
        # document["classification"] = classification

        # Step 4: Generate briefings
        # briefings = await self.classifier.generate_briefings(file_bytes, filename, classification)
        # document["briefings"] = briefings

        # Step 5: Audit
        # await self.audit.log("document_created", uploaded_by, "document", document_id)

        return document

    async def get_document(self, document_id: str, user_roles: List[str], user_team_ids: List[str]) -> Optional[Dict]:
        """Load document, enforcing visibility scope."""
        # TODO: Load from database
        # TODO: Check visibilityScope against user_roles
        # TODO: Check teamId against user_team_ids
        return None

    async def list_documents_for_user(
        self,
        user_roles: List[str],
        user_team_ids: List[str],
        is_super_user: bool,
        filters: Optional[Dict] = None,
    ) -> List[Dict]:
        """List documents filtered by user's access scope."""
        # TODO: Query with role + team filters
        # Super users see everything
        # Others see documents where:
        #   visibilityScope includes at least one of their roles
        #   AND (teamId in their teams OR document is org-wide)
        return []

    async def get_whats_new(self, user_id: str, last_seen: Optional[str] = None) -> List[Dict]:
        """Get documents created or updated since the user's last login."""
        # TODO: Query by updatedAt > last_seen, filtered by user's scope
        return []

    async def get_needs_attention(self, user_id: str, user_roles: List[str]) -> List[Dict]:
        """Get documents requiring action from this user (unacknowledged, pending review, etc.)."""
        # TODO: Query unacknowledged documents targeted at user's roles
        return []

    def _generate_id(self) -> str:
        import uuid
        return f"doc_{uuid.uuid4().hex[:12]}"
