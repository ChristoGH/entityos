# Desktop App — Tauri

## Overview

The desktop app wraps the same React frontend using [Tauri](https://tauri.app/), a lightweight Rust-based shell.

**Why Tauri over Electron:**
- ~10MB installer vs ~150MB+ for Electron
- Lower memory footprint (uses OS webview, no bundled Chromium)
- Rust backend for native integrations
- Cross-platform: Windows, macOS, Linux

## Architecture

```
platform/desktop/
  src-tauri/
    src/
      main.rs          # Tauri entry point
      commands.rs      # Native commands (file system, notifications)
    tauri.conf.json    # App config, window settings
    Cargo.toml
```

The frontend is built from `apps/web/` with `vite build` and served by Tauri.
The app connects to the same Cloud Run API backend.

## Setup (Phase 2)

```bash
cd apps/web
npm install @tauri-apps/cli @tauri-apps/api
npx tauri init
npx tauri dev        # Development
npx tauri build      # Distributable
```

## Native enhancements
- System tray with unread notification count
- Native file picker for document upload
- Desktop notifications for new messages
- Auto-update via Tauri updater

## Distribution
- `.msi` (Windows), `.dmg` (macOS), `.AppImage` / `.deb` (Linux)

CORS is pre-configured: backend includes `tauri://localhost` in allowed origins.
