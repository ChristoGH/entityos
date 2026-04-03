# EntityOS — Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────┐
│                    Client Layer                          │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Web    │  │ Desktop  │  │  Mobile  │             │
│  │ (React)  │  │ (Tauri)  │  │(Capacitor│             │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘             │
│       │              │              │                    │
│       └──────────────┴──────────────┘                    │
│                      │                                   │
│              Same React codebase                         │
│              Firebase Auth client                        │
│              Platform detection hook                     │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS + Bearer token
                       ▼
┌──────────────────────────────────────────────────────────┐
│                   API Layer (Cloud Run)                   │
│                                                          │
│  ┌─────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐ │
│  │  Auth   │  │Documents │  │ Search  │  │Messaging │ │
│  │ Routes  │  │ Routes   │  │ Routes  │  │ Routes   │ │
│  └────┬────┘  └────┬─────┘  └────┬────┘  └────┬─────┘ │
│       │             │             │             │        │
│  ┌────┴─────────────┴─────────────┴─────────────┴────┐  │
│  │              Service Layer                         │  │
│  │  auth | documents | classification | storage |    │  │
│  │  embedding | qdrant | search | chat |             │  │
│  │  messaging | audit                                │  │
│  └────┬─────────────┬─────────────┬─────────────┬────┘  │
└───────┼─────────────┼─────────────┼─────────────┼───────┘
        │             │             │             │
        ▼             ▼             ▼             ▼
  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
  │ Firebase │  │PostgreSQL│  │  Cloud   │  │  Qdrant  │
  │   Auth   │  │(Cloud SQL│  │ Storage  │  │  Cloud   │
  │          │  │   or     │  │          │  │          │
  │          │  │Firestore)│  │          │  │          │
  └──────────┘  └──────────┘  └──────────┘  └──────────┘
    Identity     App data      Documents     Vectors
    & tokens     & metadata    & files       & search
```

## Request Flow

1. User authenticates via Firebase (Google, email, etc.)
2. Client receives Firebase ID token
3. Client sends request with `Authorization: Bearer <token>`
4. FastAPI verifies token via Firebase Admin SDK
5. Backend loads user's roles and team memberships from database
6. Every query is scoped to the user's permissions
7. Vector search (Phase 2) includes metadata filters derived from permissions
8. Response is returned; audit log is written

## Data Flow — Document Upload

```
User uploads file
       │
       ▼
  Store binary → Cloud Storage (raw/{teamId}/{docId}/{filename})
       │
       ▼
  Create metadata record → PostgreSQL/Firestore (status: uploaded)
       │
       ▼
  Auto-classify → Claude API → classification result
       │
       ▼
  Generate briefings → Claude API → role-specific briefings
       │
       ▼
  Update record (status: classified, briefings attached)
       │
       ▼
  [Phase 2] Extract text → chunk → embed → index in Qdrant
```

## Permission Model

Permissions are enforced at THREE levels:

1. **UI**: Navigation and components filtered by role (cosmetic only)
2. **API**: Route-level RBAC via FastAPI dependencies (enforcement)
3. **Data**: Every query includes role + team filters (enforcement)

The backend is ALWAYS the source of truth. Never trust client-side filtering.

## Deployment Targets

| Target | Technology | Shares |
|--------|-----------|--------|
| Web | React + Vite → Cloud Run | React codebase |
| Desktop | React + Tauri | React codebase |
| Mobile | React + Capacitor | React codebase |
| API | FastAPI → Cloud Run | — |
| Workers | FastAPI → Cloud Run Jobs | Service layer |

All client targets share one React codebase. Platform-specific behaviour
is handled via the `usePlatform()` hook and Capacitor/Tauri plugins.
