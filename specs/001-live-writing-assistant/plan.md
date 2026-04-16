# Implementation Plan: Live Writing Assistant

**Branch**: `001-live-writing-assistant` | **Date**: 2026-04-16 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/001-live-writing-assistant/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

A standalone web-based writing editor with real-time AI feedback, accessible via a browser extension that registers a global keyboard shortcut (Cmd+Shift+W on Mac). Users type in the editor, receive instant feedback in a sidebar, and copy the finished text to any target application.

## Technical Context

**Language/Version**: TypeScript (latest stable)  
**Primary Dependencies**: Next.js 16, React 19+, Tailwind CSS 4+, Zustand, Playwright  
**Storage**: LocalStorage for user preferences, session storage for active writing sessions  
**Testing**: Jest + React Testing Library + Playwright for E2E  
**Target Platform**: macOS (Chrome, Firefox, Edge browsers)  
**Project Type**: Web application + Browser Extension  
**Performance Goals**: Feedback latency <2s (95th percentile), editor load time <1s  
**Constraints**: Must work offline with appropriate messaging, privacy-first (no content storage unless opted-in)  
**Scale/Scope**: MVP targets 10k initial users, single editor instance per user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|-------|
| TDD mandatory (Principle I) | ✅ PASS | All code will be written with tests first |
| Library-first architecture (Principle II) | ✅ PASS | Core editor and feedback engine as separate packages |
| Next.js + TypeScript (Principle III) | ✅ PASS | Using Next.js 16 with TypeScript |
| Documentation required (Principle IV) | ✅ PASS | JSDoc/TypeDoc for APIs, ADRs for decisions |
| Observability (Principle V) | ✅ PASS | Structured logging, metrics for feedback latency |
| Code quality gates | ✅ PASS | ESLint, TypeScript strict, 80% coverage required |
| Docker containerization | ✅ PASS | Docker + docker-compose for local dev |

## Project Structure

### Documentation (this feature)

```text
specs/001-live-writing-assistant/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/
├── web-editor/          # Next.js web application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Next.js pages
│   │   ├── hooks/       # Custom React hooks
│   │   ├── services/    # Business logic services
│   │   └── lib/         # Utilities and helpers
│   └── tests/           # Unit and integration tests
│
├── browser-extension/   # Browser extension (Chrome/Firefox/Edge)
│   ├── src/
│   │   ├── background/  # Service worker/background script
│   │   ├── content/     # Content scripts
│   │   ├── popup/       # Extension popup UI
│   │   └── options/     # Extension options page
│   └── tests/           # Extension tests
│
└── shared/              # Shared packages
    ├── editor-core/     # Core editor logic (standalone library)
    ├── feedback-engine/ # AI feedback processing (standalone library)
    └── types/           # Shared TypeScript types

docker/
├── docker-compose.yml   # Local development environment
└── Dockerfile.*         # Container definitions
```

**Structure Decision**: Three main projects under `apps/`:
- `web-editor`: Next.js web application for the writing editor
- `browser-extension`: Chrome/Firefox/Edge extension for global shortcut
- `shared/`: Library-first architecture with reusable packages

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
