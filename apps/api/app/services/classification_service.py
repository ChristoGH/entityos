"""
Classification service.
Uses AI to auto-classify documents and generate role-specific briefings.
This is where the 'organisational AI' intelligence lives in Phase 1.
"""

from typing import Dict, Optional


# Document types the system recognises
DOCUMENT_TYPES = [
    "policy",
    "constitution",
    "minutes",
    "agenda",
    "roster",
    "notice",
    "financial_report",
    "training_material",
    "handbook",
    "form",
    "correspondence",
    "guideline",
    "schedule",
    "other",
]


class ClassificationService:
    """
    AI-powered document classification and briefing generation.
    Uses Claude API for both tasks.
    """

    def __init__(self, anthropic_api_key: str):
        self.api_key = anthropic_api_key
        # TODO: Initialize Anthropic client

    async def classify(self, file_bytes: bytes, filename: str) -> Dict:
        """
        Auto-classify a document.

        Returns:
        {
            "documentType": "policy",
            "confidence": 0.92,
            "suggestedTags": ["governance", "membership", "fees"],
            "suggestedVisibility": ["member", "manager"],
            "summary": "Membership fee policy for the 2026 season...",
            "requiresAcknowledgement": true,
            "suggestedAcknowledgementRoles": ["member", "manager"]
        }
        """
        # TODO: Extract text from file (PDF, DOCX, etc.)
        # TODO: Send to Claude with classification prompt
        # TODO: Parse structured response

        # Classification prompt should include:
        # - The document text
        # - The list of valid document types
        # - The organisation's role structure
        # - Instructions to identify obligations, deadlines, affected roles

        return {
            "documentType": "other",
            "confidence": 0.0,
            "suggestedTags": [],
            "suggestedVisibility": ["member", "manager", "maintainer", "superUser"],
            "summary": "",
            "requiresAcknowledgement": False,
            "suggestedAcknowledgementRoles": [],
        }

    async def generate_briefings(
        self,
        file_bytes: bytes,
        filename: str,
        classification: Dict,
    ) -> Dict[str, Dict]:
        """
        Generate role-specific briefings from a document.

        Same source, different operational framing:
        - Member: "What this means for you"
        - Manager: "What action you need to take"
        - Maintainer: "What changed and what to update"
        - Super User: "Governance and compliance summary"

        Returns:
        {
            "member": { "title": "...", "summary": "...", "actions": [...] },
            "manager": { "title": "...", "summary": "...", "actions": [...] },
            "maintainer": { "title": "...", "summary": "...", "actions": [...] },
            "superUser": { "title": "...", "summary": "...", "actions": [...] }
        }
        """
        # TODO: Extract text
        # TODO: For each role, call Claude with role-specific briefing prompt
        # TODO: Parse and return structured briefings
        # Note: This is one API call per role, or a single call that produces all four

        roles = ["member", "manager", "maintainer", "superUser"]
        briefings = {}
        for role in roles:
            briefings[role] = {
                "title": "",
                "summary": "",
                "actions": [],
                "keyDates": [],
                "affectsYou": True,
            }
        return briefings

    def get_classification_prompt(self, text: str) -> str:
        """Build the classification prompt."""
        return f"""Classify this organisational document.

Document text:
{text[:4000]}

Respond with JSON containing:
- documentType: one of {DOCUMENT_TYPES}
- confidence: 0.0 to 1.0
- suggestedTags: list of relevant tags
- suggestedVisibility: which roles should see this (member, manager, maintainer, superUser)
- summary: 2-3 sentence summary
- requiresAcknowledgement: boolean
- suggestedAcknowledgementRoles: which roles should acknowledge

Respond ONLY with valid JSON."""

    def get_briefing_prompt(self, text: str, role: str, classification: Dict) -> str:
        """Build the role-specific briefing prompt."""
        role_frames = {
            "member": "You are briefing a general member. Focus on what this means for them personally, what they need to do, and any deadlines.",
            "manager": "You are briefing a manager. Focus on what actions they need to take, what to communicate to their team, and governance implications.",
            "maintainer": "You are briefing a technical maintainer. Focus on what changed, what needs updating in systems or records, and any dependencies.",
            "superUser": "You are briefing a senior administrator. Focus on governance, compliance, risk, and organisational impact.",
        }

        return f"""{role_frames.get(role, role_frames["member"])}

Document type: {classification.get("documentType", "unknown")}
Document summary: {classification.get("summary", "")}

Full text:
{text[:4000]}

Respond with JSON containing:
- title: brief title for this briefing
- summary: 2-4 sentences from this role's perspective
- actions: list of specific actions for this role
- keyDates: list of relevant dates or deadlines

Respond ONLY with valid JSON."""
