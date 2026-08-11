"use client";

import { useMemo, useState } from "react";
import {
  FileSpreadsheet,
  Presentation,
  FileText,
  Mail,
  Download,
  GripVertical,
  Check,
  Sparkles,
} from "lucide-react";
import {
  PageHeader,
  Panel,
  PrimaryButton,
  GhostButton,
} from "@/components/ui/primitives";
import { DynamicWatermark } from "@/components/security/secure-surface";
import { PROPERTIES } from "@/lib/mock-data";
import { useAppStore, useSecurityStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  { id: "exec", name: "Executive Luxury", slides: 12 },
  { id: "tech", name: "Tech Occupier", slides: 10 },
  { id: "compare", name: "Side-by-side Compare", slides: 8 },
];

const BRANDS = ["Address Advisors", "Co-branded Client", "White-label"];

const FLOW = [
  "Select",
  "Order",
  "Template",
  "Branding",
  "Preview",
  "Generate",
  "Deliver",
];

export default function ProposalsPage() {
  const selectedIds = useAppStore((s) => s.selectedPropertyIds);
  const setSelection = useAppStore((s) => s.setPropertySelection);
  const logEvent = useSecurityStore((s) => s.logEvent);

  const [order, setOrder] = useState<string[]>(
    selectedIds.length ? selectedIds : PROPERTIES.slice(0, 3).map((p) => p.id)
  );
  const [template, setTemplate] = useState(TEMPLATES[0].id);
  const [brand, setBrand] = useState(BRANDS[0]);
  const [step, setStep] = useState(1);
  const [generated, setGenerated] = useState(false);
  const [formats, setFormats] = useState({
    pdf: true,
    pptx: true,
    xlsx: false,
    email: true,
  });

  const properties = useMemo(
    () => order.map((id) => PROPERTIES.find((p) => p.id === id)!).filter(Boolean),
    [order]
  );

  const move = (index: number, dir: -1 | 1) => {
    const next = [...order];
    const j = index + dir;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    setOrder(next);
  };

  const generate = () => {
    setStep(5);
    setGenerated(true);
    logEvent(
      "PROPOSAL_GENERATE",
      `Generated proposal · template=${template} · brand=${brand} · props=${order.length}`,
      25
    );
    setSelection(order);
  };

  return (
    <div className="secure-surface relative">
      <DynamicWatermark dense />
      <PageHeader
        module="proposal"
        title="Proposal Center"
        description="Search → select → arrange → brand → generate PDF, PowerPoint, Excel, and tracked email — zero manual slide building."
        actions={
          <PrimaryButton module="proposal" onClick={generate}>
            <Sparkles className="h-4 w-4" /> Generate package
          </PrimaryButton>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {FLOW.map((s, i) => (
          <div
            key={s}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-semibold",
              i <= step
                ? "text-white"
                : "bg-[var(--surface)] text-[var(--muted)]"
            )}
            style={i <= step ? { background: "var(--mod-proposal-grad)" } : undefined}
          >
            {s}
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Property order" className="lg:col-span-1">
          <ul className="space-y-2">
            {properties.map((p, i) => (
              <li
                key={p.id}
                className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-2 py-2"
              >
                <GripVertical className="h-4 w-4 text-[var(--muted)]" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.buildingName}</p>
                  <p className="truncate text-[11px] text-[var(--muted)]">
                    {p.microMarket} · Grade {p.buildingGrade}
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    className="text-[10px] text-[var(--muted)] hover:text-[var(--foreground)]"
                    onClick={() => move(i, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="text-[10px] text-[var(--muted)] hover:text-[var(--foreground)]"
                    onClick={() => move(i, 1)}
                  >
                    ↓
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <GhostButton
            className="mt-3 w-full justify-center"
            onClick={() => {
              setOrder(PROPERTIES.map((p) => p.id));
              setStep(1);
            }}
          >
            Load all demo properties
          </GhostButton>
        </Panel>

        <Panel title="Template & branding" className="lg:col-span-1">
          <p className="mb-2 text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Template
          </p>
          <div className="space-y-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTemplate(t.id);
                  setStep(2);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition",
                  template === t.id
                    ? "border-[var(--mod-proposal)] bg-[var(--mod-proposal)]/10"
                    : "border-[var(--border)] hover:bg-[var(--surface-hover)]"
                )}
              >
                <span className="font-medium">{t.name}</span>
                <span className="text-[11px] text-[var(--muted)]">{t.slides} slides</span>
              </button>
            ))}
          </div>
          <p className="mb-2 mt-4 text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Branding
          </p>
          <div className="flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setBrand(b);
                  setStep(3);
                }}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-semibold",
                  brand === b
                    ? "bg-[var(--mod-proposal)] text-black"
                    : "border border-[var(--border)] text-[var(--muted)]"
                )}
              >
                {b}
              </button>
            ))}
          </div>
        </Panel>

        <Panel title="Output formats" className="lg:col-span-1">
          {(
            [
              ["pdf", "Premium PDF", FileText],
              ["pptx", "Editable PowerPoint", Presentation],
              ["xlsx", "Comparison Excel", FileSpreadsheet],
              ["email", "Tracked email", Mail],
            ] as const
          ).map(([key, label, Icon]) => (
            <label
              key={key}
              className="mb-2 flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] px-3 py-2.5"
            >
              <input
                type="checkbox"
                checked={formats[key]}
                onChange={(e) =>
                  setFormats((f) => ({ ...f, [key]: e.target.checked }))
                }
              />
              <Icon className="h-4 w-4 text-[var(--mod-proposal)]" />
              <span className="text-sm font-medium">{label}</span>
            </label>
          ))}
          <p className="mt-2 text-[11px] text-[var(--muted)]">
            PPT engine: cover, exec summary, property pages, maps, commercial,
            amenities, floor plans, comparison, contact, thank you.
          </p>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Live preview">
          <div
            className="aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] p-6"
            style={{ background: "var(--mod-proposal-grad)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">
              {brand}
            </p>
            <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold text-black">
              Property Proposal
            </h2>
            <p className="mt-2 text-sm text-black/70">
              {properties.length} properties · {TEMPLATES.find((t) => t.id === template)?.name}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {properties.slice(0, 4).map((p) => (
                <span
                  key={p.id}
                  className="rounded-lg bg-black/15 px-2 py-1 text-[11px] font-semibold text-black"
                >
                  {p.buildingName}
                </span>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="Delivery">
          {!generated ? (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center">
              <p className="text-sm text-[var(--muted)]">
                Configure selection and click Generate package.
              </p>
              <PrimaryButton module="proposal" className="mt-4" onClick={generate}>
                Generate now
              </PrimaryButton>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Check className="h-4 w-4" /> Package ready · watermarked · audited
              </div>
              {formats.pdf && (
                <GhostButton className="w-full justify-between">
                  Proposal.pdf <Download className="h-4 w-4" />
                </GhostButton>
              )}
              {formats.pptx && (
                <GhostButton className="w-full justify-between">
                  Proposal.pptx <Download className="h-4 w-4" />
                </GhostButton>
              )}
              {formats.xlsx && (
                <GhostButton className="w-full justify-between">
                  Comparison.xlsx <Download className="h-4 w-4" />
                </GhostButton>
              )}
              {formats.email && (
                <PrimaryButton module="proposal" className="w-full justify-center">
                  <Mail className="h-4 w-4" /> Send with open/click tracking
                </PrimaryButton>
              )}
              <p className="text-[11px] text-[var(--muted)]">
                Downloads require export permission. Artifacts stored in MinIO with
                retention policy.
              </p>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
