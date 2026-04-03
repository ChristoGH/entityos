Review this codebase as the lead engineer for a production platform template.

Focus on:
- Architecture coherence between frontend and backend
- Separation of concerns (routes vs services vs data access)
- Auth and RBAC correctness — is permission enforcement consistent?
- Config-driven behaviour — are branding/features/roles properly externalised?
- Database/storage design quality
- Qdrant integration boundaries (if Phase 2+)
- API contract consistency (request/response schemas)
- Error handling and edge cases
- Testability
- Naming consistency across Python and TypeScript
- Deployment readiness for Cloud Run
- White-label hygiene — any hardcoded org-specific values?

For each issue:
- Explain why it matters
- Classify severity (critical / important / nice-to-have)
- Propose a concrete fix
- Provide revised code where helpful

Also check:
- That teased features show previews, not errors
- That route guards match backend permission checks
- That the API client handles token refresh
- That audit logging covers all sensitive actions
