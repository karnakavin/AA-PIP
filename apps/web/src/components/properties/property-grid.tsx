"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Columns3,
  Download,
  MoreHorizontal,
  Pin,
} from "lucide-react";
import type { Property } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import { StatusBadge, GhostButton } from "@/components/ui/primitives";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const ALL_COLUMNS = [
  { key: "id", label: "Property ID", pinned: true },
  { key: "buildingName", label: "Building" },
  { key: "developer", label: "Developer" },
  { key: "city", label: "City" },
  { key: "microMarket", label: "Micro Market" },
  { key: "propertyType", label: "Type" },
  { key: "buildingGrade", label: "Grade" },
  { key: "availableAreaSqft", label: "Available sf" },
  { key: "rentPsf", label: "Rent / sf" },
  { key: "occupancyPct", label: "Occ %" },
  { key: "status", label: "Status" },
] as const;

type ColKey = (typeof ALL_COLUMNS)[number]["key"];

interface PropertyGridProps {
  data: Property[];
  selectable?: boolean;
}

export function PropertyGrid({ data, selectable = true }: PropertyGridProps) {
  const [visible, setVisible] = useState<ColKey[]>(
    ALL_COLUMNS.map((c) => c.key)
  );
  const [chooserOpen, setChooserOpen] = useState(false);
  const selected = useAppStore((s) => s.selectedPropertyIds);
  const toggle = useAppStore((s) => s.togglePropertySelection);
  const setSelection = useAppStore((s) => s.setPropertySelection);

  const allSelected = data.length > 0 && data.every((p) => selected.includes(p.id));

  const cols = useMemo(
    () => ALL_COLUMNS.filter((c) => visible.includes(c.key)),
    [visible]
  );

  const cell = (p: Property, key: ColKey) => {
    switch (key) {
      case "id":
        return (
          <Link
            href={`/properties/${p.id}`}
            className="font-mono text-xs text-[var(--mod-properties)] hover:underline"
          >
            {p.id}
          </Link>
        );
      case "buildingName":
        return (
          <div>
            <p className="font-medium">{p.buildingName}</p>
            <p className="text-[11px] text-[var(--muted)]">{p.propertyName}</p>
          </div>
        );
      case "availableAreaSqft":
        return formatNumber(p.availableAreaSqft);
      case "rentPsf":
        return `₹${p.rentPsf}`;
      case "occupancyPct":
        return `${p.occupancyPct}%`;
      case "status":
        return <StatusBadge status={p.status} />;
      default:
        return String(p[key]);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] bg-[var(--background)]/40 px-3 py-2">
        <GhostButton className="!py-1.5 text-xs" onClick={() => setChooserOpen((v) => !v)}>
          <Columns3 className="h-3.5 w-3.5" /> Columns
        </GhostButton>
        <GhostButton className="!py-1.5 text-xs">
          <Pin className="h-3.5 w-3.5" /> Layouts
        </GhostButton>
        <GhostButton className="!py-1.5 text-xs">
          <Download className="h-3.5 w-3.5" /> Export
        </GhostButton>
        <span className="text-[11px] text-[var(--muted)]">
          {data.length.toLocaleString("en-IN")} rows · virtual scroll ready · server-side model
        </span>
        <div className="flex-1" />
        {selected.length > 0 && (
          <span className="rounded-lg bg-[var(--mod-proposal)]/15 px-2 py-1 text-[11px] font-semibold text-[var(--mod-proposal)]">
            {selected.length} selected · Proposal
          </span>
        )}
      </div>

      {chooserOpen && (
        <div className="flex flex-wrap gap-2 border-b border-[var(--border)] px-3 py-2">
          {ALL_COLUMNS.map((c) => (
            <label
              key={c.key}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]"
            >
              <input
                type="checkbox"
                checked={visible.includes(c.key)}
                disabled={"pinned" in c && c.pinned}
                onChange={(e) => {
                  setVisible((v) =>
                    e.target.checked
                      ? [...v, c.key]
                      : v.filter((k) => k !== c.key)
                  );
                }}
              />
              {c.label}
            </label>
          ))}
        </div>
      )}

      <div className="max-h-[560px] overflow-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-[var(--surface-solid)]">
            <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
              {selectable && (
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) =>
                      setSelection(e.target.checked ? data.map((p) => p.id) : [])
                    }
                  />
                </th>
              )}
              {cols.map((c) => (
                <th key={c.key} className="whitespace-nowrap px-3 py-3 font-semibold">
                  {c.label}
                </th>
              ))}
              <th className="w-10 px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {data.map((p, i) => {
              const isSelected = selected.includes(p.id);
              return (
                <tr
                  key={p.id}
                  className={cn(
                    "border-b border-[var(--border)] transition hover:bg-[var(--surface-hover)]",
                    isSelected && "bg-[var(--mod-properties)]/5"
                  )}
                >
                  {selectable && (
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggle(p.id)}
                      />
                    </td>
                  )}
                  {cols.map((c) => (
                    <td key={c.key} className="px-3 py-3 align-middle">
                      {cell(p, c.key)}
                    </td>
                  ))}
                  <td className="px-3 py-3">
                    <Link
                      href={`/properties/${p.id}`}
                      className="text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
