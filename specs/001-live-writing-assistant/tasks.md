---

description: "Task list for Live Writing Assistant feature implementation"

---

# Tasks: Live Writing Assistant

**Input**: Design documents from `specs/001-live-writing-assistant/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: TDD is mandatory per Constitution - all implementation tasks must have corresponding failing tests first.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create monorepo structure with pnpm workspaces in apps/web-editor, apps/browser-extension, apps/shared
- [x] T002 Initialize Next.js 16 project in apps/web-editor with TypeScript and Tailwind CSS 4+
- [ ] T003 Initialize browser extension project in apps/browser-extension with Manifest V3
- [x] T004 [P] Configure pnpm workspace configuration in pnpm-workspace.yaml
- [x] T005 [P] Setup shared types package in apps/shared/types
- [x] T006 Configure ESLint, Prettier, and TypeScript strict mode
- [x] T007 Setup Docker and docker-compose for local development
- [x] T008 Configure Jest, React Testing Library, and Playwright for testing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Setup Zustand store for user preferences in apps/web-editor/src/stores/preferences.ts
- [x] T010 [P] Create shared TypeScript types for WritingSession, Feedback, WritingContext in apps/shared/types
- [x] T011 [P] Implement localStorage persistence layer for user preferences in apps/web-editor/src/lib/storage.ts
- [x] T012 Setup logging infrastructure with structured logging in apps/web-editor/src/lib/logger.ts
- [x] T013 Create base UI components (Button, Card, Input) in apps/web-editor/src/components/ui/
- [x] T014 Setup error boundary and error handling in apps/web-editor/src/components/ErrorBoundary.tsx
- [x] T015 Configure environment variable management with validation

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Real-Time Writing Feedback (Priority: P1) 🎯 MVP

**Goal**: Users can open the editor via keyboard shortcut, type text, receive feedback within 2 seconds, view explanations, and copy the text

**Independent Test**: Open editor, type text, verify feedback appears in sidebar within 2 seconds, click suggestion to see explanation, copy text to clipboard

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T016 [P] [US1] Unit test for Editor component rendering in apps/web-editor/tests/components/Editor.test.tsx
- [x] T017 [P] [US1] Unit test for Sidebar component rendering in apps/web-editor/tests/components/Sidebar.test.tsx
- [x] T018 [P] [US1] Integration test for feedback display flow in apps/web-editor/tests/integration/feedback-flow.test.ts
- [x] T019 [P] [US1] E2E test for complete writing flow in apps/web-editor/tests/e2e/writing-flow.spec.ts
- [x] T020 [US1] Unit test for clipboard copy functionality in apps/web-editor/tests/utils/clipboard.test.ts

### Implementation for User Story 1

- [x] T021 [P] [US1] Create Editor component in apps/web-editor/src/components/Editor.tsx
- [x] T022 [P] [US1] Create Sidebar component in apps/web-editor/src/components/Sidebar.tsx
- [x] T023 [P] [US1] Create FeedbackItem component in apps/web-editor/src/components/FeedbackItem.tsx
- [x] T024 [US1] Implement debounced text analysis hook in apps/web-editor/src/hooks/useTextAnalysis.ts
- [x] T025 [US1] Create feedback API service mock in apps/web-editor/src/services/feedbackApi.ts
- [x] T026 [US1] Integrate editor with sidebar for feedback display in apps/web-editor/src/components/EditorLayout.tsx
- [x] T027 [US1] Implement explanation modal/popover in apps/web-editor/src/components/ExplanationModal.tsx
- [x] T028 [US1] Implement clipboard copy functionality in apps/web-editor/src/lib/clipboard.ts
- [x] T029 [US1] Add loading and empty states for sidebar in apps/web-editor/src/components/Sidebar.tsx
- [x] T030 [US1] Add performance metrics for feedback latency in apps/web-editor/src/lib/metrics.ts

**Checkpoint**: User Story 1 fully functional - editor opens, displays feedback, shows explanations, copies text

---

## Phase 4: User Story 2 - Non-Intrusive Feedback Display (Priority: P2)

**Goal**: Feedback appears in a collapsible sidebar that doesn't obstruct the writing area

**Independent Test**: Type continuously without interruption, verify sidebar doesn't block content, collapse and expand sidebar

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T031 [P] [US2] Unit test for Sidebar collapse/expand in apps/web-editor/tests/components/SidebarCollapse.test.tsx
- [ ] T032 [P] [US2] Integration test for sidebar position in apps/web-editor/tests/integration/sidebar-position.test.ts

### Implementation for User Story 2

- [ ] T033 [P] [US2] Implement collapsible sidebar with animation in apps/web-editor/src/components/Sidebar.tsx
- [ ] T034 [P] [US2] Add sidebar position toggle (left/right/bottom) in apps/web-editor/src/components/Sidebar.tsx
- [ ] T035 [P] [US2] Create sidebar toggle button in apps/web-editor/src/components/SidebarToggle.tsx
- [ ] T036 [US2] Persist sidebar collapsed state in user preferences in apps/web-editor/src/stores/preferences.ts
- [ ] T037 [US2] Add responsive sidebar behavior for narrow screens in apps/web-editor/src/components/Sidebar.tsx

**Checkpoint**: User Story 2 fully functional - sidebar is collapsible, position configurable, responsive

---

## Phase 5: User Story 3 - Context-Aware Suggestions (Priority: P3)

**Goal**: Feedback understands context (formal/casual/technical) and provides appropriate suggestions

**Independent Test**: Write formal email content, verify formal suggestions; write casual chat, verify casual suggestions; switch contexts, verify adaptation

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T038 [P] [US3] Unit test for context detection in apps/web-editor/tests/services/contextDetection.test.ts
- [ ] T039 [P] [US3] Integration test for context-aware feedback in apps/web-editor/tests/integration/context-feedback.test.ts

### Implementation for User Story 3

- [ ] T040 [P] [US3] Implement context detection service in apps/web-editor/src/services/contextDetection.ts
- [ ] T041 [P] [US3] Create context selector UI component in apps/web-editor/src/components/ContextSelector.tsx
- [ ] T042 [US3] Integrate context detection with feedback API in apps/web-editor/src/hooks/useTextAnalysis.ts
- [ ] T043 [US3] Add context-specific feedback styling in apps/web-editor/src/components/FeedbackItem.tsx
- [ ] T044 [US3] Persist default context preference in apps/web-editor/src/stores/preferences.ts

**Checkpoint**: User Story 3 fully functional - context detection works, suggestions adapt to context

---

## Phase 6: Browser Extension Integration

**Purpose**: Enable global keyboard shortcut to open the web editor

- [ ] T045 [P] Implement browser extension background script in apps/browser-extension/src/background/index.ts
- [ ] T046 [P] Register global keyboard shortcut (Cmd+Shift+W) in apps/browser-extension/src/background/commands.ts
- [ ] T047 Create extension popup UI in apps/browser-extension/src/popup/index.html
- [ ] T048 Create extension options page in apps/browser-extension/src/options/index.html
- [ ] T049 Implement message passing between extension and web editor in apps/browser-extension/src/background/index.ts
- [ ] T050 Configure extension manifest with permissions in apps/browser-extension/manifest.json

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements and cross-cutting requirements

- [ ] T051 [P] Implement offline mode detection and user messaging in apps/web-editor/src/hooks/useOnlineStatus.ts
- [ ] T052 [P] Add privacy consent UI in apps/web-editor/src/components/PrivacyConsent.tsx
- [ ] T053 Implement feedback interaction logging in apps/web-editor/src/services/feedbackApi.ts
- [ ] T054 Add keyboard shortcuts help modal in apps/web-editor/src/components/KeyboardShortcuts.tsx
- [ ] T055 Optimize bundle size and performance in apps/web-editor/next.config.js
- [ ] T056 Run full test suite and fix any failures
- [ ] T057 Verify all success criteria are met (SC-001 through SC-006)

---

## Dependencies Graph

```
Phase 1 (Setup)
    │
    ▼
Phase 2 (Foundational) ─────────────────────────────────────────┐
    │                                                           │
    ▼                                                           │
Phase 3 (US1 - MVP) ────────────────────────────────────────────┼──► Phase 7 (Polish)
    │                                                           │
    ▼                                                           │
Phase 4 (US2) ──────────────────────────────────────────────────┘
    │
    ▼
Phase 5 (US3)
    │
    ▼
Phase 6 (Extension)
```

---

## Parallel Execution Opportunities

| Phase | Parallel Tasks |
|-------|----------------|
| Phase 1 | T001-T008 (can all run in parallel after T001) |
| Phase 2 | T009-T015 (T009, T010, T011 can run in parallel) |
| Phase 3 | T021-T023, T025-T027 (UI components in parallel) |
| Phase 4 | T033-T035 (sidebar components in parallel) |
| Phase 5 | T040-T042 (context services in parallel) |
| Phase 6 | T045-T047 (extension components in parallel) |
| Phase 7 | T051-T052 (independent polish tasks) |

---

## MVP Scope

**MVP includes**: Phase 1 + Phase 2 + Phase 3 (User Story 1)
- Users can open editor, type text, receive feedback, view explanations, copy text
- This delivers the core value proposition of the product

**Post-MVP**: Phase 4 (sidebar improvements) → Phase 5 (context awareness) → Phase 6 (extension) → Phase 7 (polish)