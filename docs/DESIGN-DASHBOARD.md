# PIP Visual Design Spec — Dashboard (Canonical)

**Status:** Accepted as implementation target  
**Source:** Product design mockup (Address Advisors PIP)  
**Owner:** Chief Architect  
**Implementer:** Senior Developer (Claude Code)

This document is the **UI contract** for the Executive Dashboard and shell chrome.  
If code and this spec disagree, **this spec wins** until a new ADR updates it.

---

## 1. Design language (locked)

| Token | Spec |
|-------|------|
| Theme | **Light-first** enterprise (white / soft gray canvas) |
| Sidebar | Solid **deep navy / royal blue** rail (not floating glass) |
| Surfaces | White cards, subtle border (`#E5E7EB`), soft shadow |
| Radius | 12–16px cards; 8–10px controls |
| Typography | Clean sans (Outfit/Inter-substitute already in app); bold KPI numbers |
| Density | High-information executive dashboard — not sparse marketing layout |
| Accents | Blue primary CTA; green for positive deltas; chart palette multi-hue |
| Avoid | Dark-glass luxury shell as default; purple-everywhere; generic admin templates |

> Phase 0 shipped a dark glass shell as a prototype. **Align UI to this light mockup** in Phase 0.5 / Design Sync.

---

## 2. Shell chrome

### 2.1 Left sidebar (deep blue)

**Order (exact):**
1. Dashboard  
2. Properties  
3. Leasing  
4. Sales  
5. Managed Office  
6. Clients  
7. Brokers  
8. Developers  
9. Locations  
10. Upload Center  
11. Proposal Center  
12. Reports & Analytics  
13. Approvals *(badge count)*  
14. Activity Logs  
15. Media Library  
16. Settings  

**Also on sidebar:**
- Brand lockup: **ADDRESS ADVISORS** + PIP subtitle  
- **Quick Proposal** mini-card (CTA into Proposal Center)  
- Footer: **AA Workspace** switcher  

**Behavior:** Active item = lighter/raised state on navy. Collapsible later; v1 fixed width ~260px.

### 2.2 Top bar

- Left: `Dashboard | Welcome back, {FirstName}`  
- Center: Global search + `Ctrl + K` hint  
- Right: Notifications *(badge)*, Help, Profile (name + role: Database Manager)  
- Action: **Custom Dashboard** dropdown  

---

## 3. Dashboard layout (widget map)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  KPI × 6 (equal width row)                                               │
├───────────────┬───────────────┬───────────────┬──────────────────────────┤
│ Availability  │ Top Micro     │ Properties by │ Recent Activity          │
│ Overview      │ Markets       │ Type          │ feed                     │
│ (donut)       │ (hbar)        │ (donut)       │                          │
├───────────────────────────────┬───────────────┬──────────────────────────┤
│ Property Map View             │ Recent        │ Top Properties           │
│ (cluster / heatmap toggle)    │ Proposals     │ (by views)               │
│                               ├───────────────┤                          │
│                               │ Quick Filters │                          │
├───────────────────────────────┴───────────────┴──────────────────────────┤
│ Quick Actions strip                                                      │
└──────────────────────────────────────────────────────────────────────────┘
```

### 3.1 KPI cards (row)

| KPI | Example | Delta |
|-----|---------|-------|
| Total Properties | 24,536 | ↑ 8.5% MoM |
| Available for Lease | 12,436 | ↑ 6.2% |
| Available for Sale | 4,753 | ↑ 4.8% |
| Managed Office | 1,248 | ↑ 3.1% |
| Total Locations | 128 | ↑ 2.4% |
| Total Developers | 215 | ↑ 1.7% |

Each card: icon tile · label · big value · green trend %. Unique icon per KPI.

### 3.2 Middle widgets

1. **Property Availability Overview** — donut: Available / Occupied / Under Offer / Upcoming + legend %  
2. **Top Micro Markets** — horizontal bars (Whitefield, CBD, ORR, …)  
3. **Properties by Type** — donut: Commercial / Office / Retail / Industrial  
4. **Recent Activity** — feed: actor · action · property · relative time  

### 3.3 Lower widgets

5. **Property Map View** — Bengaluru (and multi-city later); pins + clusters; toggle **Cluster | Heatmap**; zoom controls  
6. **Recent Proposals** — id · client · property count · format tag (PDF/PPT) · time  
7. **Top Properties (By Views)** — rank · thumb · name · location · view count  
8. **Quick Filters** — Location, Type, Status, Availability, Area (sqft range), Rent (₹/sqft range) → **Search Properties**  

### 3.4 Quick Actions footer

Buttons (icons + labels):  
Add Property · Upload Data · Create Proposal · Add Client · Add Broker · Generate Report · Bulk Update · Export Data  

Export / Bulk Update require permission gates (security model).

---

## 4. Component inventory (for Claude Code)

| Component | Path (target) | Notes |
|-----------|---------------|-------|
| `AppSidebar` | `components/layout/app-sidebar.tsx` | Navy rail; exact nav order |
| `AppTopbar` | `components/layout/app-topbar.tsx` | Welcome + search + profile |
| `KpiStatCard` | `components/dashboard/kpi-stat-card.tsx` | Light card + trend |
| `AvailabilityDonut` | `components/dashboard/availability-donut.tsx` | Recharts |
| `MicroMarketBars` | `components/dashboard/micromarket-bars.tsx` | Recharts |
| `PropertyTypeDonut` | `components/dashboard/property-type-donut.tsx` | Recharts |
| `ActivityFeed` | `components/dashboard/activity-feed.tsx` | |
| `PropertyMapPanel` | `components/dashboard/property-map-panel.tsx` | Mapbox stub → real later |
| `RecentProposalsList` | `components/dashboard/recent-proposals.tsx` | |
| `TopViewedProperties` | `components/dashboard/top-viewed.tsx` | |
| `DashboardQuickFilters` | `components/dashboard/quick-filters.tsx` | |
| `QuickActionsBar` | `components/dashboard/quick-actions.tsx` | |
| `QuickProposalCard` | `components/layout/quick-proposal-card.tsx` | Sidebar |

---

## 5. API contracts (dashboard)

`GET /api/v1/dashboard/summary`

```json
{
  "kpis": {
    "totalProperties": { "value": 24536, "deltaPct": 8.5 },
    "availableLease": { "value": 12436, "deltaPct": 6.2 },
    "availableSale": { "value": 4753, "deltaPct": 4.8 },
    "managedOffice": { "value": 1248, "deltaPct": 3.1 },
    "locations": { "value": 128, "deltaPct": 2.4 },
    "developers": { "value": 215, "deltaPct": 1.7 }
  },
  "availability": [
    { "status": "Available", "pct": 50.5 },
    { "status": "Occupied", "pct": 35.6 },
    { "status": "UnderOffer", "pct": 8.7 },
    { "status": "Upcoming", "pct": 4.8 }
  ],
  "topMicroMarkets": [{ "name": "Whitefield", "count": 4200 }],
  "byType": [{ "type": "Commercial", "pct": 63.8 }],
  "recentActivity": [],
  "recentProposals": [],
  "topViewed": [],
  "map": { "city": "Bengaluru", "points": [] }
}
```

- Cached in Redis (TTL 60–120s)  
- All numbers server-aggregated — **never** computed from full property dump in browser  

---

## 6. Security overlays on this UI

Even with a light executive look:
- Map + commercial widgets on classified workspaces still get **dynamic watermark**
- **Export Data** / **Bulk Update** → permission + audit  
- Activity feed is read-only projection of audit stream (no PII leakage beyond policy)

---

## 7. Explicit non-goals for Design Sync PR

- Do not rebuild Proposal PDF engine  
- Do not connect live Mapbox key yet (use styled placeholder / static cluster mock)  
- Do not change backend schema except adding dashboard query endpoints/stubs  
- Do not drop existing module routes — **restyle shell + rebuild dashboard to match mockup**
