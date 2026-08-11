# Design Sync — Claude Code Ticket Pack

**Epic:** UI Design Sync to product mockup  
**Architect:** Cursor (Chief Architect)  
**Developer:** Claude Code (Senior Software Developer)  
**Rule:** One ticket = one PR when possible. Do not expand scope.

---

## TICKET DS-001 — Shell chrome (sidebar + topbar)

**Goal:** Match mockup navigation and header.

**In scope:**
- Deep navy sidebar; brand lockup ADDRESS ADVISORS
- Nav order exactly as `docs/DESIGN-DASHBOARD.md` §2.1
- Approvals badge + Notifications badge
- Quick Proposal card + AA Workspace footer
- Topbar: `Dashboard | Welcome back, {name}` · search · Ctrl+K · profile (Database Manager) · Custom Dashboard

**Out of scope:** New modules backend, dark theme polish

**Acceptance:**
- Side-by-side with mockup: nav labels/order match
- Active route highlighted
- Light page canvas behind content

**Do not:** Invent extra nav items; keep floating glass sidebar

---

## TICKET DS-002 — Design tokens (light enterprise)

**Goal:** CSS variables for light dashboard.

**In scope:**
- Canvas `#F5F7FB` / white cards / navy `#0B1F4B` (or equivalent from mockup)
- Border, shadow, radius tokens
- KPI trend green; chart color set
- Default theme = light

**Acceptance:** Dashboard and shell match light mockup contrast; no purple-default theme

---

## TICKET DS-003 — KPI row (6 cards)

**Goal:** Exact 6 KPIs from mockup with icons + MoM deltas.

**Data:** Use mock JSON matching `GET /api/v1/dashboard/summary` shape (can be frontend mock until API exists).

**Acceptance:** Values, labels, and green ↑ deltas render; responsive wrap on tablet

---

## TICKET DS-004 — Analytics row (3 charts + activity)

**Goal:** Availability donut · Top Micro Markets bars · Properties by Type donut · Recent Activity feed

**Acceptance:** Layout matches §3 middle section; legends readable; empty states handled

---

## TICKET DS-005 — Map + proposals + top viewed + quick filters

**Goal:** Lower grid per mockup.

**In scope:**
- Map panel with Cluster/Heatmap toggle (stub map OK)
- Recent Proposals list with PDF/PPT tags
- Top Properties by Views (ranked 1–5)
- Quick Filters → navigates to `/properties` with query params

**Acceptance:** Visual parity with mockup structure; Search Properties routes correctly

---

## TICKET DS-006 — Quick Actions footer

**Goal:** 8 action buttons per mockup.

**Acceptance:**
- Each routes to correct module or opens stub modal
- Export Data / Bulk Update disabled or gated with tooltip if no permission flag

---

## TICKET DS-007 — Dashboard API stub

**Goal:** ASP.NET `GET /api/v1/dashboard/summary` returning contract in DESIGN-DASHBOARD.md

**Acceptance:** Swagger shows endpoint; web can swap mock → `fetch` via env flag

---

## Execution order

```
DS-002 → DS-001 → DS-003 → DS-004 → DS-005 → DS-006 → DS-007
```

Tokens first, then chrome, then widgets top-to-bottom, then API.

---

## Architect review checklist (every PR)

- [ ] Matches DESIGN-DASHBOARD.md widget map  
- [ ] No unbounded client-side property arrays for KPIs  
- [ ] Security: export/bulk still gated  
- [ ] No new infrastructure services  
- [ ] Light theme is default  
