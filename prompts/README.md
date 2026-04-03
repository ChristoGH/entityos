# EntityOS — Cursor Agent Prompts

These prompts are designed for use with Cursor or similar AI coding assistants.
They map to actual build sessions, not theoretical architecture discussions.

## Build Session Prompts

### 1. Backend — Auth + RBAC + Document CRUD (`01-backend-foundation.md`)

```
You are acting as a senior Python backend engineer.

Complete the FastAPI backend skeleton in apps/api/.

Priority tasks:
1. Wire up Firebase Admin SDK in core/security.py — verify ID tokens, extract claims
2. Implement the database layer using SQLAlchemy + asyncpg with PostgreSQL
3. Complete the document_service.py — full CRUD with Cloud Storage integration
4. Complete the classification_service.py — wire to Anthropic Claude API for auto-classification and briefing generation
5. Implement the audit_service.py — write structured audit logs to the database
6. Add proper error handling and validation to all route handlers
7. Add database migration setup (Alembic)
8. Write tests for auth verification, document CRUD, and RBAC enforcement

The skeleton is already in place. Do not restructure — implement the TODOs.
Keep implementations clean, practical, and production-aware.
Use dependency injection via FastAPI's Depends system.
```

### 2. Frontend — Shell + Auth + Documents (`02-frontend-foundation.md`)

```
You are acting as a senior React engineer.

Complete the React frontend in apps/web/.

Priority tasks:
1. Wire up Firebase Auth in AuthContext.tsx — Google sign-in, token management
2. Make the AppShell responsive — sidebar collapses to bottom nav on mobile viewports
3. Complete DocumentLibraryPage — fetch and display documents from the API, show classification badges, filter by type
4. Complete DocumentUploadPage — real file upload to the API, show live classification results
5. Build a DocumentDetailPage — show metadata, role-specific briefing, acknowledgement button, download link
6. Connect the Dashboard — fetch whats_new and needs_attention from the API
7. Add proper loading, error, and empty states to all pages
8. Ensure the FeatureGate tease system works correctly for Phase 2/3 features

The component structure is in place. Implement the data fetching and interactivity.
Use the api.ts client for all backend calls.
Keep styling inline for now — do not add a CSS framework.
Use TypeScript throughout.
```

### 3. Ingestion Pipeline (`03-ingestion-pipeline.md`)

```
You are acting as an AI platform engineer.

Build the document ingestion pipeline in apps/api/app/services/ and apps/api/app/workers/.

Pipeline stages:
1. Extract text from uploaded documents (PDF, DOCX, TXT)
2. Chunk text into semantic segments (aim for ~500 token chunks with overlap)
3. Generate embeddings using the configured provider
4. Push vectors to Qdrant with full metadata payload

Requirements:
- Each stage updates document status in the database (extracted → chunked → embedded → indexed)
- Idempotent — re-running on the same document replaces existing chunks/vectors
- Permission metadata (visibilityScope, teamId, roles) must be attached to every Qdrant point
- Implement deletion: when a document is updated or removed, old vectors are cleaned up
- Wire the Qdrant payload structure from the architecture docs
- Add error handling and retry logic for each stage
- Can run as inline processing or as a background worker

Use the existing service interfaces in services/__init__.py.
Create worker scripts in workers/ that can be triggered via API or run as Cloud Run Jobs.
```

## Deployment Prompts

### 4. PRD Review (`04-review-prd.md`)

```
Review the PRD in docs/onboarding/current-prd.md.

Tasks:
1. Extract all branding values and map to config/default/branding.json fields
2. Extract contact details and map to config/default/contact.json
3. Map requested features to config/default/features.json status values
4. Map role labels to config/default/roles.json
5. Identify document types and map to classification_service.py DOCUMENT_TYPES
6. Identify missing information and create a TODO list
7. Produce docs/onboarding/deployment-summary.md

Do not implement code. Only extract and structure configuration.
```

### 5. Apply Branding (`05-apply-branding.md`)

```
Apply the branding from docs/onboarding/current-prd.md to this codebase.

Update:
- config/default/branding.json
- config/default/contact.json
- config/default/features.json
- config/default/roles.json
- Any hardcoded placeholder text in components

Rules:
- All display text must come from config, not hardcoded in components
- Place TODO markers where the PRD lacks a value
- Regenerate PLACEHOLDER_AUDIT.md with current status
```

### 6. Generate Usage Guides (`06-usage-guides.md`)

```
Generate usage guides based on the current PRD and enabled features.

Write to docs/usage-guides/:
- member-guide.md
- manager-guide.md
- maintainer-guide.md
- super-user-guide.md

Each guide should:
- Use the organisation name and role labels from config
- Describe workflows for enabled features only
- Use placeholders where org-specific details are unknown
- Be written for non-technical users
- Include screenshots placeholders marked as [SCREENSHOT: description]
```

### 7. Code Review (`07-code-review.md`)

```
Review this codebase as the lead engineer for a production deployment.

Focus on:
- Auth and RBAC correctness (are permissions enforced consistently?)
- Data access patterns (does every query respect visibility scope?)
- API security (input validation, error handling, information leakage)
- Config-driven design (are there any hardcoded org-specific values?)
- Template reusability (would cloning this for a new client work cleanly?)
- TypeScript type safety
- Test coverage gaps

For each issue: explain why it matters, classify severity (critical/high/medium/low), and propose a fix.
```

### 8. Template Hygiene (`08-template-hygiene.md`)

```
Check this repository for template reusability issues.

Find:
- Hardcoded organisation names, emails, phone numbers, addresses
- Hardcoded logos or image references
- Client-specific assumptions in business logic
- Display text that should come from config but doesn't
- Seed data that looks like production data
- Environment values committed to source

For each issue: explain why it breaks reusability and fix it.
Regenerate PLACEHOLDER_AUDIT.md when done.
```
