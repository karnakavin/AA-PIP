"use client";

import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  MapPinned,
  Sparkles,
  Clock,
} from "lucide-react";
import {
  PageHeader,
  KpiCard,
  Panel,
  PrimaryButton,
  GhostButton,
  StatusBadge,
} from "@/components/ui/primitives";
import { DASHBOARD_KPIS, PROPERTIES, ACTIVITY_LOGS, IMPORT_BATCHES } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

const TREND = [
  { month: "Mar", proposals: 42, occupancy: 84 },
  { month: "Apr", proposals: 51, occupancy: 85 },
  { month: "May", proposals: 48, occupancy: 86 },
  { month: "Jun", proposals: 63, occupancy: 86 },
  { month: "Jul", proposals: 71, occupancy: 87 },
  { month: "Aug", proposals: 58, occupancy: 87 },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        module="dashboard"
        title="Executive Command Center"
        description="Live property intelligence across markets, proposals, imports, and risk — your Excel replacement at enterprise scale."
        actions={
          <>
            <GhostButton>
              Customize widgets
            </GhostButton>
            <Link href="/proposals">
              <PrimaryButton module="proposal">New proposal</PrimaryButton>
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {DASHBOARD_KPIS.map((k, i) => (
          <KpiCard key={k.id} {...k} index={i} />
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Proposal & occupancy trend"
          action={
            <span className="text-[11px] text-[var(--muted)]">Draggable widget · pinned</span>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND}>
                <defs>
                  <linearGradient id="gProp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4a017" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#d4a017" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gOcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "#151c2c",
                    border: "1px solid rgba(148,163,184,0.2)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="proposals"
                  stroke="#d4a017"
                  fill="url(#gProp)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke="#7c3aed"
                  fill="url(#gOcc)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="AI Insights"
          action={<Sparkles className="h-4 w-4 text-[var(--mod-analytics)]" />}
        >
          <ul className="space-y-3 text-sm">
            <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/40 p-3">
              <p className="font-medium">Whitefield availability spike</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                +78k sf Grade A released this week. Recommend refreshing client shortlists for IT/ITES.
              </p>
            </li>
            <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/40 p-3">
              <p className="font-medium">Import IMP-7781 needs approval</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                18.4 GB Bangalore inventory · 1,204 probable duplicates · 3,118 row errors.
              </p>
            </li>
            <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/40 p-3">
              <p className="font-medium text-red-300">High-risk capture attempt</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Untrusted device tried screen capture on BKC commercial terms — session flagged.
              </p>
            </li>
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Panel title="Market snapshot" className="lg:col-span-1">
          <div className="space-y-3">
            {[
              { city: "Bengaluru", sf: "18.2M", color: "var(--mod-properties)" },
              { city: "Hyderabad", sf: "9.4M", color: "var(--mod-developers)" },
              { city: "Mumbai", sf: "6.1M", color: "var(--mod-sales)" },
              { city: "Chennai", sf: "4.8M", color: "var(--mod-leasing)" },
            ].map((c) => (
              <div key={c.city} className="flex items-center gap-3">
                <MapPinned className="h-4 w-4" style={{ color: c.color }} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{c.city}</span>
                    <span className="text-[var(--muted)]">{c.sf} avail</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${40 + Math.random() * 50}%`,
                        background: c.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Recent properties" className="lg:col-span-1">
          <ul className="space-y-2">
            {PROPERTIES.slice(0, 4).map((p) => (
              <li key={p.id}>
                <Link
                  href={`/properties/${p.id}`}
                  className="flex items-center justify-between rounded-xl px-2 py-2 transition hover:bg-[var(--surface-hover)]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.buildingName}</p>
                    <p className="truncate text-[11px] text-[var(--muted)]">
                      {p.microMarket} · {formatNumber(p.availableAreaSqft)} sf
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Approval queue" className="lg:col-span-1">
          <ul className="space-y-3">
            {IMPORT_BATCHES.filter((b) => b.status === "Pending Approval").map(
              (b) => (
                <li
                  key={b.id}
                  className="rounded-xl border border-[var(--border)] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium">{b.fileName}</p>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">
                    {b.sizeLabel} · {formatNumber(b.rowsTotal)} rows · {b.id}
                  </p>
                  <Link href="/approvals" className="mt-2 inline-block text-xs font-semibold text-[var(--mod-approvals)]">
                    Review →
                  </Link>
                </li>
              )
            )}
            <li className="rounded-xl border border-[var(--border)] p-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-[var(--mod-proposal)]" />
                Proposal PRP-2026-0812 awaiting brand QA
              </div>
            </li>
          </ul>
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="Recent activity">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  <th className="pb-2 font-semibold">Time</th>
                  <th className="pb-2 font-semibold">Action</th>
                  <th className="pb-2 font-semibold">Actor</th>
                  <th className="pb-2 font-semibold">Detail</th>
                  <th className="pb-2 font-semibold">Risk</th>
                </tr>
              </thead>
              <tbody>
                {ACTIVITY_LOGS.slice(0, 5).map((a) => (
                  <tr key={a.id} className="border-t border-[var(--border)]">
                    <td className="py-2.5 text-xs text-[var(--muted)]">
                      {new Date(a.timestamp).toLocaleString()}
                    </td>
                    <td className="py-2.5 font-mono text-xs">{a.action}</td>
                    <td className="py-2.5 text-xs">{a.actorEmail}</td>
                    <td className="py-2.5 text-xs text-[var(--muted)]">{a.detail}</td>
                    <td className="py-2.5">
                      <span
                        className={
                          a.riskScore > 70
                            ? "text-red-400"
                            : a.riskScore > 30
                              ? "text-amber-400"
                              : "text-emerald-400"
                        }
                      >
                        {a.riskScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}
