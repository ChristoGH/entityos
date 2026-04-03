Apply the branding and organisational configuration from /docs/onboarding/current-prd.md to this codebase.

Update:
- config/default/branding.json
- config/default/contact.json
- config/default/features.json (set correct active/teased/coming_soon status)
- config/default/roles.json (update labels if organisation uses different terminology)
- Replace placeholder assets if real ones are provided

Rules:
- Do not hardcode values across components if they belong in config
- Preserve template reusability — config files drive the UI, not inline strings
- Place TODO markers where the PRD lacks a value
- Create /docs/onboarding/branding-applied.md summarising all changes made
- Run through /docs/onboarding/deployment-checklist.md and note completion status
