# factory-sandbox

Throwaway sandbox for the software factory (see `~/D/software-factory/factory/`).
Coding agents open pull requests here; **the auto-merge guardrail decides** what merges.

- Agents never push to `main` — branch protection requires the guardrail checks on every PR.
- Safe change-classes (docs-only, dependency bumps) auto-merge when all gates are green.
- Everything else — and always auth/payments/migrations/public-API/infra — waits for a human.

Gates: `npm test` (with a coverage floor via c8), `npm run lint`, `npm run typecheck`,
gitleaks secret scan, semgrep SAST. Governing principle: *AI suggests and accelerates;
deterministic policy decides and enforces.*

_Guardrail smoke test: docs-only change class._
