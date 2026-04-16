# WriteRight Constitution

## Core Principles

### I. Test-Driven Development (NON-NEGOTIABLE)
TDD is mandatory for all production code. The workflow MUST be: Tests written → User approved → Tests fail → Then implement. The Red-Green-Refactor cycle MUST be strictly enforced. No production code without failing tests first. Code coverage MUST exceed 80% for core business logic.

### II. Library-First Architecture
Every feature starts as a standalone library. Libraries MUST be self-contained, independently testable, and well-documented. Each library MUST have a clear, single purpose—no organizational-only libraries. Shared logic MUST be extracted into packages with proper versioning.

### III. Modern Stack with Stability
MUST use latest stable versions of frameworks and libraries. Next.js is the preferred choice for web applications. Docker MUST be used for containerization. Dependencies MUST be regularly updated, but major version upgrades require explicit approval. TypeScript is mandatory for type safety.

### IV. Documentation as Code
All public APIs MUST be documented with JSDoc/TypeDoc. Every library MUST include a README with usage examples. Architecture decisions MUST be recorded in ADRs (Architecture Decision Records). Code comments MUST explain "why", not "what".

### V. Observability & Debuggability
Text I/O ensures debuggability. Structured logging is required for all services. Every feature MUST include appropriate metrics. Error messages MUST be actionable and user-friendly. Distributed tracing MUST be implemented for inter-service communication.

## Technology Stack

**Primary Framework**: Next.js (latest stable) with TypeScript  
**Containerization**: Docker with docker-compose for local development  
**Styling**: Tailwind CSS (latest stable)  
**State Management**: Zustand or React Query  
**Testing**: Jest + React Testing Library + Playwright for E2E  
**API**: REST with OpenAPI spec + GraphQL where appropriate  
**Database**: PostgreSQL (primary), Redis (caching/sessions)  
**AI Integration**: Modular adapter pattern for LLM providers  
**CI/CD**: GitHub Actions with automated testing gates

## Development Workflow

### Code Quality Gates
- All PRs MUST pass linting (ESLint + Prettier)
- All PRs MUST pass type checking (TypeScript strict mode)
- All PRs MUST have >80% test coverage for changed code
- All PRs MUST pass security scanning (dependency audit)
- All PRs MUST pass E2E tests in CI pipeline

### TDD Enforcement
1. Write failing test first (Red)
2. Write minimal code to pass test (Green)
3. Refactor while keeping tests green (Refactor)
4. Commit only after all three steps complete

### Review Process
- At least one approval required for all changes
- Self-approvals NOT allowed
- Reviewers MUST verify test quality, not just code correctness
- Architecture changes require senior approval

## Governance

**Version**: 1.0.0 | **Ratified**: 2026-04-16 | **Last Amended**: 2026-04-16

### Amendment Procedure
1. Propose change with rationale in PR
2. Require documentation of impact on existing features
3. Require migration plan if breaking changes
4. Require approval from at least two maintainers
5. Update version following semantic versioning:
   - MAJOR: Backward incompatible governance/principle changes
   - MINOR: New principle or materially expanded guidance
   - PATCH: Clarifications, wording, typo fixes

### Compliance Review
All implementation plans MUST verify compliance with this constitution. Complexity MUST be justified against these principles. Use this constitution as the source of truth for development decisions.

### Template Alignment
Templates in `.specify/templates/` MUST be updated when principles change to ensure consistency across all generated artifacts.