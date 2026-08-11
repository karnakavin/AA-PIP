# Address Advisors — Property Intelligence Platform (PIP)

Enterprise Edition v1.0 — single source of truth for commercial real estate intelligence.

Replaces 20 GB+ Excel workbooks with a secure, searchable, auditable platform for property master data, streaming imports, proposal generation (PDF / PPT / Excel / email), and immutable activity logs.

## Repository layout

```
apps/web          Next.js 16 · React 19 · Tailwind · Framer Motion (enterprise UI)
apps/api          ASP.NET Core 8 · Clean Architecture · CQRS / MediatR
infra/            Docker Compose (Postgres/PostGIS, Redis, ES, MinIO, RabbitMQ) + SQL
docs/             Architecture, security model, ADRs
```

## Quick start (UI)

```bash
cd apps/web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to the executive dashboard.

**Keyboard:** `Ctrl/Cmd + K` command palette · sensitive surfaces are watermarked and capture-deterrent.

## Infrastructure

```bash
docker compose -f infra/docker-compose.yml up -d
```

Applies `infra/sql/001_init.sql` (partitioned properties, staging imports, append-only audit).

## API (when .NET 8 SDK available)

```bash
cd apps/api
dotnet restore
dotnet run --project Pip.Api
```

Health: `GET /health` · Swagger in Development.

## Core modules (UI)

| Module | Route | Status |
|--------|-------|--------|
| Dashboard | `/dashboard` | Interactive KPIs + charts |
| Property Master | `/properties` | Filters + grid + profile |
| Import Engine | `/uploads` | Streaming 20GB+ design |
| Proposal Center | `/proposals` | PDF/PPT/Email workflow |
| Activity Logs | `/activity` | Immutable audit + capture events |
| Other domains | `/leasing` … `/settings` | Scaffolded shells |

## Security highlights

- Dynamic user watermark on confidential views
- `getDisplayMedia` / PrintScreen / print shortcut deterrence + audit
- Append-only audit schema (no UPDATE/DELETE for app role)
- Export / proposal generation permission gates (API contracts)

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Delivery phases

0. **Foundation** (this PR) — shell, design system, core flows, schema, API skeleton  
1. Property Master + streaming import  
2. Search / filters / maps (ES + PostGIS)  
3. Proposal render engines  
4. Keycloak, field-level ACL, SIEM, soak tests  

© Address Advisors — Confidential
