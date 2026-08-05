# Address Advisors — Property Intelligence Platform (PIP)
## Enterprise Architecture — Edition v1.0

### Problem Statement

Address Advisors currently maintains commercial real estate intelligence in Excel workbooks exceeding **20 GB**. Spreadsheet clients cannot load, filter, or collaborate on datasets of this size. PIP replaces Excel as the **single source of truth** for properties, proposals, media, and audit.

---

## 1. Solution Principles

| Principle | Implication |
|-----------|-------------|
| Never load a dataset wholesale | Chunked ingest, server-side filter/sort/page, virtualized grids |
| Search ≠ SQL | PostgreSQL for transactional truth; Elasticsearch for NL / facet search |
| Media out of DB | MinIO / S3 object storage + CDN; DB holds metadata + checksums |
| Security by design | Zero Trust, field-level ACL, immutable audit, dynamic watermark |
| Proposal is a product | Dedicated generation pipeline (PDF / PPTX / XLSX / email) |
| Feature-proof | Modular bounded contexts; event-driven extension points |

---

## 2. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Clients: Next.js PWA (Desktop / Tablet) + Command Palette + Maps       │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTPS / TLS 1.3
┌───────────────────────────────▼─────────────────────────────────────────┐
│  Edge: CDN · WAF · Rate limits · Device trust headers                   │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
┌───────────────────────────────▼─────────────────────────────────────────┐
│  API Gateway / BFF                                                       │
│  ASP.NET Core — Clean Architecture · CQRS · MediatR · SignalR            │
│  AuthN: Keycloak/Authentik (OIDC + MFA + Passkeys + SSO)                 │
│  AuthZ: RBAC + ABAC + Row/Column/Field policies                          │
└─┬──────────┬──────────┬──────────┬──────────┬──────────┬────────────────┘
  │          │          │          │          │          │
  ▼          ▼          ▼          ▼          ▼          ▼
PostgreSQL  Redis   Elasticsearch  MinIO   RabbitMQ   Hangfire
(OLTP +     (cache,  (NL search,   (media)  (events)   (jobs:
 partitions) sessions, facets)                       import, export,
            locks)                                   proposals, OCR)
```

### Bounded Contexts (DDD)

1. **Identity & Access** — users, roles, policies, sessions, devices  
2. **Property Master** — buildings, floors, commercial terms, nearby POIs  
3. **Inventory & Availability** — lease / sale / managed office snapshots  
4. **Import Engine** — staging, mapping, validation, duplicate detection, rollback  
5. **Media Library** — assets, versions, AI tags, compression  
6. **Proposal Center** — selection, templates, branding, generation, delivery  
7. **Search & Discovery** — filters, saved views, map/geo queries  
8. **Analytics & Reports** — KPIs, executive packs, custom reports  
9. **Audit & Compliance** — immutable event log, SIEM export, risk signals  
10. **Notifications** — in-app, email, Teams/Slack webhooks  

---

## 3. Replacing 20 GB Excel — Data Strategy

### Why Excel fails

- Entire workbook materializes in RAM  
- Single-writer collaboration  
- No field-level security or audit  
- Binary formats corrupt; formulas drift  
- No spatial / full-text / versioned history  

### PIP ingest model

1. **Upload** large files via multipart / resumable (Tus) to MinIO staging  
2. **Parse streaming** (ExcelDataReader / OpenXML SAX / CSV streaming) — never load 20 GB into process memory  
3. **Chunk rows** (e.g. 5–10k) → validate → write staging tables  
4. **Column mapping** UI with type inference + required-field checks  
5. **Duplicate detection** (fuzzy building name + lat/lng + developer + city)  
6. **Approval gate** → promote staging → production partitions  
7. **Rollback** via import batch ID (soft-delete / restore)  

### Storage layout (PostgreSQL)

- Partition `properties` by `city` or hash of `property_id`  
- Separate tables for floors, commercial terms, nearby POIs, documents  
- JSONB for extensible attributes with GIN indexes  
- PostGIS for lat/lng, radius, polygon  
- Timescale or partitioned history for audit snapshots  

### Query path for millions of rows

- API always requires filter or cursor pagination  
- AG Grid Enterprise → server-side row model  
- Elasticsearch for free-text / NL search; hydrate IDs from Postgres  
- Redis cache for hot filters, saved views, dashboard KPIs  

---

## 4. Frontend Architecture (Next.js)

- **App Router** + TypeScript + Tailwind + shadcn/ui primitives  
- **UI source of truth:** product mockup locked in [`DESIGN-DASHBOARD.md`](./DESIGN-DASHBOARD.md) + [ADR-003](./adr/003-light-dashboard-design.md) — **light-first**, deep navy sidebar, white KPI cards  
- **Module accents** remain for domain identity inside light chrome  
- **TanStack Query** for server state; optimistic mutations where safe  
- **AG Grid Enterprise** (license required in prod) for property grids  
- **Framer Motion** for intentional motion (sidebar, drawers, KPI hover)  
- **Command palette** (Ctrl+K), global search, right drawers, keyboard nav  
- **Security UX**: dynamic watermark overlay, copy/print restrictions on sensitive routes, session banners  
- **Claude Code tickets:** [`backlog/DESIGN-SYNC.md`](./backlog/DESIGN-SYNC.md)  

---

## 5. Backend Architecture (ASP.NET Core)

```
src/
  Pip.Api/                 # Controllers, SignalR hubs, middleware
  Pip.Application/         # CQRS commands/queries, validators, DTOs
  Pip.Domain/              # Aggregates, value objects, domain events
  Pip.Infrastructure/      # EF Core, Redis, ES, MinIO, Hangfire, email
  Pip.Workers/             # Import / Proposal / OCR consumers
```

Patterns: Clean Architecture, CQRS, Repository + Unit of Work, Outbox for reliable events.

---

## 6. Security Architecture (Zero Trust)

| Control | Implementation |
|---------|----------------|
| AuthN | OIDC via Keycloak; MFA; passkeys; SSO |
| AuthZ | RBAC roles + ABAC attributes + row/column/field policies |
| Transport | TLS 1.3 only |
| At rest | AES-256 (DB TDE / column encryption for PII) |
| Sessions | Short-lived access tokens; device binding; idle timeout; concurrent session limits |
| IP / Device | Allowlists for privileged roles; device trust signals |
| Data exfil | Export permissions; download approval; dynamic watermark (user+time+IP) |
| Screen capture | Browser deterrents + watermark + audit (true OS capture cannot be blocked) |
| Audit | Append-only immutable log; SIEM forward; before/after diffs |
| Risk | Anomaly detection on bulk export / off-hours access |

### Sensitive-data UX controls (frontend)

- Overlay watermark on property / proposal / export views  
- `user-select: none` on classified fields; disable context menu where policy requires  
- Detect `display-media` / visibility changes; log `SCREEN_CAPTURE_ATTEMPT`  
- Block print stylesheet for classified pages; require export permission for PDF/PPT  
- Session monitoring heartbeat via SignalR  

---

## 7. Proposal Generation Pipeline

```
Select properties → Order → Template + Branding → Preview
        → Hangfire job → render engines:
            PDF (QuestPDF / Playwright)
            PPTX (Open XML SDK)
            XLSX / DOCX
            Email (attachments + tracking pixels)
        → Store artifacts in MinIO → audit + notify
```

---

## 8. Non-Functional Targets

| Metric | Target |
|--------|--------|
| Property scale | 10M+ properties |
| Concurrent users | Thousands |
| API p95 | < 300 ms (cached / indexed paths) |
| Import | Streaming; progress via SignalR |
| Availability | HA across AZs; RPO/RTO defined in DR runbook |
| Accessibility | WCAG 2.2 AA |

---

## 9. Deployment

- Docker images for `web`, `api`, `worker`  
- Kubernetes (HPA on CPU/RPS); managed Postgres + Redis  
- GitHub Actions CI (lint, test, scan, deploy)  
- Observability: OpenTelemetry → Prometheus / Grafana; Serilog → Loki/SIEM  

---

## 10. Delivery Phases

**Phase 0 — Foundation (this repo bootstrap)**  
Design system, shell UI, module routes, security overlays, Docker compose, domain schema, API skeleton.

**Phase 1 — Property Master + Import**  
CRUD, virtual grid, streaming import, duplicate detection, audit.

**Phase 2 — Search + Filters + Maps**  
ES indexing, nested filter builder, PostGIS radius/polygon.

**Phase 3 — Proposal Center**  
Templates, PDF/PPT engines, email tracking.

**Phase 4 — Hardening**  
Keycloak, field-level security, SIEM, DR drills, performance soak tests.

---

## 11. Repository Layout

```
apps/web          Next.js enterprise UI
apps/api          ASP.NET Core API (Clean Architecture)
infra/            docker-compose, k8s manifests
docs/             architecture, ADRs, security
packages/         shared OpenAPI / types (future)
```
