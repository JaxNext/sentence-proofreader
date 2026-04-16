# Research: Live Writing Assistant

## Decisions Made

### 1. Web Editor Framework

**Decision**: Next.js 16 with React 19+

**Rationale**: 
- Constitution mandates Next.js as preferred web framework
- Next.js provides fast initial load (<1s target)
- Server-side rendering improves perceived performance
- Large ecosystem for React components

**Alternatives considered**:
- Vanilla React: Rejected - no SSR, slower initial load
- Vue.js: Rejected - not aligned with constitution stack
- Svelte: Rejected - smaller ecosystem, less TypeScript support

---

### 2. Browser Extension Framework

**Decision**: Chrome Extension Manifest V3 with cross-browser support

**Rationale**:
- Manifest V3 is the current standard for Chrome extensions
- Supports global keyboard shortcuts via `commands` API
- Can open web editor in new tab via `tabs.create()`
- Firefox and Edge support similar APIs with minor differences

**Alternatives considered**:
- Native macOS app (Electron): Rejected - heavier, separate installation
- PWA with keyboard shortcuts: Rejected - limited global shortcut support
- Browser-specific extensions: Rejected - maintenance overhead

---

### 3. State Management

**Decision**: Zustand for client state, React Query for server state

**Rationale**:
- Zustand: Lightweight, minimal boilerplate, TypeScript-friendly
- React Query: Best-in-class for server state caching, built-in retry logic
- Both are in the constitution's recommended stack

**Alternatives considered**:
- Redux: Rejected - excessive boilerplate
- Context API: Rejected - not suitable for complex state
- Recoil: Rejected - less mature ecosystem

---

### 4. Real-Time Feedback Architecture

**Decision**: Debounced API calls with optimistic UI updates

**Rationale**:
- 500ms debounce prevents excessive API calls while maintaining responsiveness
- Optimistic UI updates ensure no perceived lag
- AI service called only when user pauses typing
- Local caching of recent feedback reduces redundant calls

**Alternatives considered**:
- WebSocket: Rejected - overkill for request-response pattern
- Server-sent events: Rejected - not needed for on-demand feedback
- Polling: Rejected - inefficient, unnecessary latency

---

### 5. Testing Strategy

**Decision**: Jest + React Testing Library + Playwright

**Rationale**:
- Constitution mandates this exact stack
- Jest: Fast, mature, excellent TypeScript support
- React Testing Library: User-centric testing approach
- Playwright: Reliable E2E testing, cross-browser support

---

### 6. Containerization

**Decision**: Docker with docker-compose

**Rationale**:
- Constitution mandates Docker for containerization
- docker-compose enables local development with all services
- Easy to add AI service mock for testing

---

## Open Questions (Deferred to Implementation)

1. **AI Service Integration**: Which LLM provider to use? (OpenAI, Anthropic, self-hosted)
2. **Authentication**: How to handle user auth? (NextAuth.js, custom, OAuth providers)
3. **Deployment**: Which hosting platform? (Vercel, AWS, self-hosted)

These questions do not block MVP development and can be addressed during implementation.