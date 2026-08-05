# ADR-003: Adopt light enterprise dashboard mockup as UI source of truth

## Status
Accepted

## Context
Phase 0 shipped a dark glassmorphism prototype shell. Product provided a high-fidelity light-theme dashboard mockup (Address Advisors PIP) that is the intended production look: navy sidebar, white KPI cards, donut/bar analytics, map panel, quick filters, and quick actions.

## Decision
1. Treat `docs/DESIGN-DASHBOARD.md` as the canonical UI contract for shell + dashboard.
2. Restyle the application chrome to **light-first** with a **deep navy sidebar**.
3. Rebuild the dashboard widget layout to match the mockup widget map exactly.
4. Keep architecture (streaming import, dual-store, security model) unchanged.

## Consequences
- Existing dark-glass tokens become secondary (optional theme), not default.
- Claude Code implements Design Sync tickets against the design doc, not free interpretation.
- Map uses a stub until Mapbox/Google keys are provisioned.
