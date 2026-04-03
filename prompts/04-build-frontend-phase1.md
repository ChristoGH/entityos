You are acting as a senior React/TypeScript engineer building Phase 1 of an organisation platform frontend.

The skeleton already exists in /apps/web/. Your job is to make it fully functional and polished.

Phase 1 scope:
- Firebase Authentication (Google sign-in)
- Role-aware sidebar navigation
- Protected routes by role
- Dashboard with "What's New" and "Needs Attention" sections
- Document library with filtering by type, team, status
- Document upload with drag-and-drop and live AI classification feedback
- Document detail view with role-specific briefing
- Acknowledgement button and tracking status
- Basic team listing
- Admin console stub (user list, audit log viewer)
- Teased feature previews for Phase 2-3 modules

Work with existing files:
- /apps/web/src/app/App.tsx — entry point
- /apps/web/src/app/Router.tsx — routes
- /apps/web/src/features/auth/ — auth context, login, route guard
- /apps/web/src/features/dashboard/ — dashboard page
- /apps/web/src/features/documents/ — library and upload pages
- /apps/web/src/components/layout/AppShell.tsx — shell with sidebar
- /apps/web/src/components/tease/FeatureGate.tsx — feature gating
- /apps/web/src/lib/api.ts — API client
- /apps/web/src/lib/navigation.ts — nav config
- /apps/web/src/types/index.ts — shared types
- /config/default/*.json — branding, features, roles, contacts

Requirements:
- Wire up Firebase Auth (replace dev placeholders)
- Connect all pages to the backend API
- Add loading, empty, and error states to every data-driven page
- Implement proper TypeScript throughout
- Keep styling clean and professional using inline styles or CSS modules
- Use config-driven branding (colours, product name, tagline from branding.json)
- Sidebar should show teased features with "Soon" badge
- Clicking a teased feature shows the TeasePreview component
- Dashboard roadmap section shows upcoming features from features.json
- Make it responsive (collapsible sidebar on mobile)
- No external UI framework — keep it dependency-light

The design should feel like an operational console, not a generic admin panel.
Read the branding config to apply the organisation's colours and identity.
