You are acting as a senior Python backend engineer building Phase 1 of an organisation platform.

The skeleton already exists in /apps/api/. Your job is to make it functional.

Phase 1 scope:
- Firebase token verification (replace dev placeholders with real Firebase Admin SDK calls)
- PostgreSQL database integration (use asyncpg + SQLAlchemy async)
- Google Cloud Storage integration for document uploads
- Document CRUD with role-based visibility filtering
- AI classification on upload using Claude API (Anthropic SDK)
- AI briefing generation per role using Claude API
- Acknowledgement tracking (document_id + user_id + timestamp)
- Dashboard data endpoints (what's new, needs attention)
- Audit logging for all significant actions

Work with the existing files:
- /apps/api/app/main.py — entry point
- /apps/api/app/core/security.py — auth and RBAC (replace TODOs)
- /apps/api/app/core/config.py — settings
- /apps/api/app/api/routes/ — route handlers (replace TODOs)
- /apps/api/app/services/ — business logic (replace TODOs)
- /apps/api/app/schemas/__init__.py — pydantic models

Requirements:
- Use dependency injection patterns
- Keep services testable with clear interfaces
- Use proper async/await throughout
- Add database migration setup (Alembic)
- Add proper error handling and HTTP status codes
- Mark Phase 2+ features with clear TODO comments
- Do not implement vector search, chat, or messaging yet

Database tables needed:
- users (uid, email, display_name, roles, team_ids, status, last_seen_at, created_at)
- teams (id, name, description, manager_ids, visibility, created_at)
- documents (id, title, filename, storage_path, uploaded_by, team_id, classification, tags, visibility_scope, status, version, supersedes_document_id, requires_acknowledgement_from_roles, briefings, created_at, updated_at)
- acknowledgements (id, document_id, user_id, acknowledged_at)
- audit_logs (id, actor_id, action, resource_type, resource_id, metadata, created_at)

Keep it production-minded but not over-engineered. This is a starter, not a final system.
