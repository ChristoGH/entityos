# EntityOS

**The operating system for clubs, churches, schools, and community organisations.**

EntityOS transforms how member-based organisations manage their people, documents, decisions, and communications — augmented by AI, governed by design, deployed to your brand in days.

---

## What is EntityOS?

Every club, church, school, association, and community group runs on the same fundamental operations: managing members and roles, storing and distributing documents, communicating with the right people, tracking decisions, and preserving institutional knowledge. Most do this with a chaotic mix of WhatsApp, Google Drive, email, and manual effort.

EntityOS replaces that chaos with a single intelligent platform — one that understands your organisation's structure, knows who should see what, and progressively becomes indispensable as you use it.

## Core idea

EntityOS is not a one-shot deployment. It's a **phased buildout** — a living organisational AI system that starts simple and grows with the client. Phase 1 is already useful. Each subsequent phase lights up capabilities that were visible from day one.

## Modules

| Module | Phase | Status |
|--------|-------|--------|
| Identity & Roles | 1 | Active |
| Teams & Groups | 1 | Active |
| Document Management | 1 | Active |
| Smart Classification (AI) | 1 | Active |
| Role-Specific Briefings (AI) | 1 | Active |
| Dashboard & Attention Items | 1 | Active |
| Ask Your Documents (Search) | 2 | Teased |
| AI Assistant (Scoped Chat) | 2 | Teased |
| Publish & Track (Distribution) | 3 | Teased |
| Targeted Communications | 3 | Teased |
| Acknowledgement Tracking | 3 | Teased |
| Meeting Intelligence | 4 | Coming Soon |
| Organisational Memory | 4 | Coming Soon |
| Policy Change Tracker | 4 | Coming Soon |
| Insights & Analytics | 4 | Coming Soon |

**Teased** = visible in the UI with a preview card. Creates natural pull for the next phase.

## Deployment targets

| Platform | Technology | Phase |
|----------|-----------|-------|
| Web App | React + Vite → Cloud Run | 1 |
| Desktop App | Tauri (Rust shell, ~10MB) | 2 |
| Mobile App | Capacitor (iOS + Android) | 2 |
| Browser Extension | Chrome/Edge | 3 |

All targets share the **same React codebase**. Platform-specific wrappers live in `/platform`.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Backend | Python FastAPI |
| Auth | Firebase Authentication |
| Database | PostgreSQL (Cloud SQL) or Firestore |
| File Storage | Google Cloud Storage |
| Vector Search | Qdrant Cloud (Phase 2) |
| AI | Anthropic Claude API |
| Hosting | Google Cloud Run |

## White-label architecture

EntityOS is a **private template repo** — clone it for each new client, configure branding and features via JSON, deploy.

```
config/default/
  branding.json    ← logo, colours, product name, tagline
  contact.json     ← support email, phone, address
  features.json    ← which modules are active / teased / coming soon
  roles.json       ← role labels (customisable per org type)
```

Three feature states drive the entire UI:
- `active` — fully functional
- `teased` — visible in sidebar with beautiful preview card
- `coming_soon` — shown on roadmap only

## Role model

| Role | Default Label | Church | School | Sports Club |
|------|--------------|--------|--------|-------------|
| member | Member | Member | Parent / Learner | Player / Member |
| manager | Manager | Elder / Deacon | HOD / Teacher | Coach / Committee |
| maintainer | Maintainer | Ministry Leader | Department Head | Team Manager |
| superUser | Super User | Administrator | Principal / Admin | Chairman / Admin |

Labels are config-driven — change `roles.json`, not application code.

## Quick start

```bash
# Clone
git clone git@github.com:ChristoGH/entityos.git my-org-portal
cd my-org-portal

# Configure
cp docs/onboarding/prd-template.md docs/onboarding/current-prd.md
# Edit config/default/branding.json, contact.json, features.json, roles.json

# Frontend
cd apps/web && npm install && npm run dev

# Backend
cd apps/api && pip install -r requirements.txt && uvicorn app.main:app --reload
```

## Project structure

```
entityos/
  apps/
    web/                    # React + TypeScript frontend
      src/
        app/                # App entry, router
        components/         # Layout shell, tease system
        features/           # Feature modules (auth, dashboard, documents, ...)
        hooks/              # Platform detection, utilities
        lib/                # API client, navigation config
        types/              # Shared TypeScript types
    api/                    # Python FastAPI backend
      app/
        api/routes/         # Auth, users, teams, documents, search, chat, messaging, admin
        core/               # Config, security (Firebase + RBAC), logging
        services/           # Business logic (document, classification, storage, audit, ...)
        schemas/            # Pydantic request/response models
        models/             # Database models
        workers/            # Background job processors

  config/default/           # White-label configuration
  platform/                 # Desktop (Tauri) and mobile (Capacitor) adapters
  docs/                     # Architecture, onboarding, usage guides
  prompts/                  # Cursor agent prompts for each build session
  seeds/demo/               # Realistic demo seed data
```

## How to start a new deployment

1. Create a new private repo from this template
2. Copy `docs/onboarding/prd-template.md` → `current-prd.md` and fill it in
3. Update `config/default/*.json` with client branding and features
4. Run the Cursor prompts in `/prompts` to build out the implementation
5. Review `PLACEHOLDER_AUDIT.md` — nothing should be left unchecked
6. Deploy to Cloud Run

## Phased buildout

### Phase 1 — Smart Foundation
Auth, roles, teams, document upload with AI auto-classification, role-specific briefings, dashboard with "what's new" and "needs attention." Already useful on day one.

### Phase 2 — Knowledge Layer
Vector ingestion pipeline, semantic search via Qdrant, scoped AI assistant (RAG chat). Desktop and mobile apps go live. Teased features light up.

### Phase 3 — Action Layer
Document distribution with acknowledgement tracking, targeted messaging by role/team/group, briefing mode. The platform starts driving organisational behaviour.

### Phase 4 — Memory Layer
Organisational memory, meeting intelligence, decision lineage, policy change tracking, analytics. The platform knows things about the organisation that no single person remembers.

## Cursor prompts

Pre-built prompts in `/prompts` map to actual build sessions:

| Prompt | Purpose |
|--------|---------|
| `01-review-prd.md` | Extract config from a client PRD |
| `02-apply-branding.md` | Apply branding across the codebase |
| `03-build-backend-phase1.md` | Wire up auth, RBAC, document CRUD |
| `04-build-frontend-phase1.md` | Complete the React shell and pages |
| `05-build-ingestion-pipeline.md` | Build the vector ingestion pipeline |
| `06-build-search-chat.md` | Implement semantic search and RAG chat |
| `07-review-codebase.md` | Production readiness review |
| `08-generate-usage-guides.md` | Generate role-specific user guides |
| `09-template-hygiene.md` | Check for hardcoded values |

## The market

EntityOS serves **governed member organisations** — groups with real structure, roles, documents, and communications that are underserved by enterprise software but have outgrown WhatsApp and Google Drive:

- Sports clubs and federations
- Churches and religious organisations
- Schools and training academies
- Residents' associations and body corporates
- Community groups and NGOs
- Professional associations

## Git workflow

**Template repo** (this repo):
- `main` = clean baseline
- `dev` = template improvements
- Never merge client-specific work back

**Per-deployment repos** (cloned from template):
- `main` = production
- `dev` = deployment-specific changes

## License

Private. All rights reserved.

---

*EntityOS — the operating system for organisations that run on people, documents, and decisions.*
