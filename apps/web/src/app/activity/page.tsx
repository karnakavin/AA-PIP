"use client";

import {
  PageHeader,
  Panel,
} from "@/components/ui/primitives";
import { DynamicWatermark } from "@/components/security/secure-surface";
import { ACTIVITY_LOGS } from "@/lib/mock-data";
import { useSecurityStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ActivityPage() {
  const local = useSecurityStore((s) => s.localEvents);
  const captureAttempts = useSecurityStore((s) => s.captureAttempts);

  const merged = [
    ...local.map((e) => ({
      id: e.id,
      action: e.action,
      resourceType: "Session",
      resourceId: "—",
      actorEmail: "kavitha.rao@addressadvisors.com",
      ip: "103.21.244.12",
      device: "This session",
      browser: "Current",
      timestamp: e.timestamp,
      riskScore: e.riskScore,
      detail: e.detail,
    })),
    ...ACTIVITY_LOGS,
  ];

  return (
    <div className="secure-surface relative">
      <DynamicWatermark />
      <PageHeader
        module="activity"
        title="Immutable Activity Logs"
        description="Every login, search, view, edit, upload, export, proposal, and capture attempt — with user, device, IP, browser, before/after, and risk score."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Panel>
          <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Events (demo + session)
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
            {merged.length}
          </p>
        </Panel>
        <Panel>
          <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Capture attempts (this session)
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-red-400">
            {captureAttempts}
          </p>
        </Panel>
        <Panel>
          <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
            SIEM forward
          </p>
          <p className="mt-1 text-sm font-medium text-emerald-300">
            Append-only · OpenTelemetry ready
          </p>
        </Panel>
      </div>

      <Panel title="Audit stream">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                <th className="pb-2">Timestamp</th>
                <th className="pb-2">Action</th>
                <th className="pb-2">Resource</th>
                <th className="pb-2">Actor</th>
                <th className="pb-2">IP / Device</th>
                <th className="pb-2">Detail</th>
                <th className="pb-2">Risk</th>
              </tr>
            </thead>
            <tbody>
              {merged.map((a) => (
                <tr key={a.id} className="border-t border-[var(--border)] align-top">
                  <td className="py-3 text-xs text-[var(--muted)] whitespace-nowrap">
                    {new Date(a.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        a.action.includes("CAPTURE") && "text-red-400"
                      )}
                    >
                      {a.action}
                    </span>
                  </td>
                  <td className="py-3 text-xs">
                    {a.resourceType}
                    <br />
                    <span className="text-[var(--muted)]">{a.resourceId}</span>
                  </td>
                  <td className="py-3 text-xs">{a.actorEmail}</td>
                  <td className="py-3 text-xs text-[var(--muted)]">
                    {a.ip}
                    <br />
                    {a.device} · {a.browser}
                  </td>
                  <td className="py-3 max-w-xs text-xs text-[var(--muted)]">
                    {a.detail}
                  </td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-xs font-bold",
                        a.riskScore > 70
                          ? "bg-red-500/20 text-red-300"
                          : a.riskScore > 30
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                      )}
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
  );
}
