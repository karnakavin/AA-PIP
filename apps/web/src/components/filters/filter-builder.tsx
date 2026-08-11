"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Save,
  Share2,
  Star,
  Filter,
  MapPin,
} from "lucide-react";
import { GhostButton, PrimaryButton } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export type FilterOp =
  | "equals"
  | "contains"
  | "gt"
  | "lt"
  | "between"
  | "in";

export interface FilterRule {
  id: string;
  field: string;
  op: FilterOp;
  value: string;
}

export interface FilterGroup {
  id: string;
  combinator: "AND" | "OR";
  rules: FilterRule[];
}

const FIELDS = [
  "City",
  "Micro Market",
  "Property Type",
  "Building Grade",
  "Status",
  "Rent PSF",
  "Available Area",
  "Developer",
  "Occupancy %",
  "Nearby Metro",
];

const OPS: { value: FilterOp; label: string }[] = [
  { value: "equals", label: "equals" },
  { value: "contains", label: "contains" },
  { value: "gt", label: ">" },
  { value: "lt", label: "<" },
  { value: "between", label: "between" },
  { value: "in", label: "in list" },
];

const SAVED = [
  { name: "Grade A Whitefield Available", shared: true },
  { name: "Managed Office HSR < ₹150", shared: false },
  { name: "Near Metro · 300+ seats", shared: true },
];

interface FilterBuilderProps {
  onApply?: (groups: FilterGroup[], nlQuery: string) => void;
  accentVar?: string;
}

export function FilterBuilder({
  onApply,
  accentVar = "var(--mod-properties)",
}: FilterBuilderProps) {
  const [nlQuery, setNlQuery] = useState("");
  const [groups, setGroups] = useState<FilterGroup[]>([
    {
      id: "g1",
      combinator: "AND",
      rules: [
        { id: "r1", field: "City", op: "equals", value: "Bengaluru" },
        { id: "r2", field: "Building Grade", op: "in", value: "A+, A" },
      ],
    },
  ]);

  const summary = useMemo(() => {
    return groups
      .map((g) =>
        g.rules
          .map((r) => `${r.field} ${r.op} ${r.value}`)
          .join(` ${g.combinator} `)
      )
      .join("  ·  ");
  }, [groups]);

  const updateRule = (
    groupId: string,
    ruleId: string,
    patch: Partial<FilterRule>
  ) => {
    setGroups((gs) =>
      gs.map((g) =>
        g.id !== groupId
          ? g
          : {
              ...g,
              rules: g.rules.map((r) =>
                r.id === ruleId ? { ...r, ...patch } : r
              ),
            }
      )
    );
  };

  const addRule = (groupId: string) => {
    setGroups((gs) =>
      gs.map((g) =>
        g.id !== groupId
          ? g
          : {
              ...g,
              rules: [
                ...g.rules,
                {
                  id: `r_${Date.now()}`,
                  field: "City",
                  op: "equals",
                  value: "",
                },
              ],
            }
      )
    );
  };

  const removeRule = (groupId: string, ruleId: string) => {
    setGroups((gs) =>
      gs.map((g) =>
        g.id !== groupId
          ? g
          : { ...g, rules: g.rules.filter((r) => r.id !== ruleId) }
      )
    );
  };

  const addGroup = () => {
    setGroups((gs) => [
      ...gs,
      {
        id: `g_${Date.now()}`,
        combinator: "OR",
        rules: [
          { id: `r_${Date.now()}`, field: "Status", op: "equals", value: "Available" },
        ],
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Filter
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
        />
        <input
          value={nlQuery}
          onChange={(e) => setNlQuery(e.target.value)}
          placeholder='Natural language: "Office in Whitefield below ₹100" · "300 seats near metro"'
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[var(--border-strong)]"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {SAVED.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setNlQuery(s.name)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]"
          >
            {s.shared ? (
              <Share2 className="h-3 w-3" />
            ) : (
              <Star className="h-3 w-3" />
            )}
            {s.name}
          </button>
        ))}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
        >
          <MapPin className="h-3 w-3" /> Radius / Polygon
        </button>
      </div>

      {groups.map((group, gi) => (
        <div
          key={group.id}
          className="rounded-xl border border-[var(--border)] bg-[var(--background)]/30 p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                Group {gi + 1}
              </span>
              <div className="flex rounded-lg border border-[var(--border)] p-0.5 text-[11px]">
                {(["AND", "OR"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() =>
                      setGroups((gs) =>
                        gs.map((g) =>
                          g.id === group.id ? { ...g, combinator: c } : g
                        )
                      )
                    }
                    className={cn(
                      "rounded-md px-2 py-0.5 font-semibold",
                      group.combinator === c
                        ? "text-white"
                        : "text-[var(--muted)]"
                    )}
                    style={
                      group.combinator === c
                        ? { background: accentVar }
                        : undefined
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <GhostButton
              className="!px-2 !py-1 text-xs"
              onClick={() => addRule(group.id)}
            >
              <Plus className="h-3 w-3" /> Rule
            </GhostButton>
          </div>

          <div className="space-y-2">
            {group.rules.map((rule) => (
              <div
                key={rule.id}
                className="grid grid-cols-1 gap-2 md:grid-cols-[1.2fr_0.7fr_1.4fr_auto]"
              >
                <select
                  value={rule.field}
                  onChange={(e) =>
                    updateRule(group.id, rule.id, { field: e.target.value })
                  }
                  className="rounded-lg border border-[var(--border)] bg-transparent px-2 py-2 text-sm outline-none"
                >
                  {FIELDS.map((f) => (
                    <option key={f} value={f} className="bg-[var(--surface-solid)]">
                      {f}
                    </option>
                  ))}
                </select>
                <select
                  value={rule.op}
                  onChange={(e) =>
                    updateRule(group.id, rule.id, {
                      op: e.target.value as FilterOp,
                    })
                  }
                  className="rounded-lg border border-[var(--border)] bg-transparent px-2 py-2 text-sm outline-none"
                >
                  {OPS.map((o) => (
                    <option key={o.value} value={o.value} className="bg-[var(--surface-solid)]">
                      {o.label}
                    </option>
                  ))}
                </select>
                <input
                  value={rule.value}
                  onChange={(e) =>
                    updateRule(group.id, rule.id, { value: e.target.value })
                  }
                  className="rounded-lg border border-[var(--border)] bg-transparent px-2 py-2 text-sm outline-none"
                  placeholder="Value"
                />
                <button
                  type="button"
                  onClick={() => removeRule(group.id, rule.id)}
                  className="rounded-lg p-2 text-[var(--muted)] hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-2">
        <GhostButton onClick={addGroup}>
          <Plus className="h-3.5 w-3.5" /> Nested group
        </GhostButton>
        <GhostButton>
          <Save className="h-3.5 w-3.5" /> Save filter
        </GhostButton>
        <GhostButton>
          <Share2 className="h-3.5 w-3.5" /> Share
        </GhostButton>
        <div className="flex-1" />
        <p className="max-w-md truncate text-[11px] text-[var(--muted)]">
          {summary}
        </p>
        <PrimaryButton
          module="properties"
          onClick={() => onApply?.(groups, nlQuery)}
        >
          Apply filters
        </PrimaryButton>
      </div>
    </div>
  );
}
