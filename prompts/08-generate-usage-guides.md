Using the PRD in /docs/onboarding/current-prd.md and the current application modules, generate usage guides for each role.

Write them to:
- docs/usage-guides/member-guide.md
- docs/usage-guides/manager-guide.md
- docs/usage-guides/maintainer-guide.md
- docs/usage-guides/super-user-guide.md

Read /config/default/branding.json for the product name and organisation details.
Read /config/default/features.json to know which features are active, teased, or coming soon.
Read /config/default/roles.json for role labels.

Each guide should:
- Use the organisation's product name (from branding.json)
- Use the correct role labels (from roles.json)
- Only describe features that are active (from features.json)
- Mention teased features briefly as "coming soon"
- Be written for a non-technical user
- Include step-by-step workflows for core tasks
- Use placeholders like [Organisation Name] where org-specific details are missing
- Be structured with clear headings and numbered steps

Guide structure for each role:
1. Welcome and overview
2. Getting started (login, navigation)
3. Your dashboard (what you'll see)
4. Core tasks (role-specific)
5. Documents (viewing, searching, acknowledging)
6. Communication (if messaging is active)
7. Getting help (support contact from contact.json)

Role-specific sections:
- Member: viewing documents, acknowledging policies, using search
- Manager: uploading documents, publishing to teams, sending messages, reviewing acknowledgements
- Maintainer: managing team libraries, adjusting metadata, triggering re-ingestion
- Super User: user management, role assignment, audit log, system settings
