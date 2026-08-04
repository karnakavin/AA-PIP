"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Building2,
  TrainFront,
  Plane,
  FileSpreadsheet,
} from "lucide-react";
import {
  PageHeader,
  Panel,
  PrimaryButton,
  GhostButton,
  StatusBadge,
} from "@/components/ui/primitives";
import { DynamicWatermark } from "@/components/security/secure-surface";
import { PROPERTIES } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

const TABS = [
  "Overview",
  "Gallery",
  "Commercial",
  "Availability",
  "Documents",
  "Floor Plans",
  "Amenities",
  "Nearby",
  "History",
  "Proposal",
  "Activity",
  "Audit",
  "Analytics",
  "Notes",
  "Comments",
];

export default function PropertyProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = PROPERTIES.find((p) => p.id === id);
  if (!property) notFound();

  return (
    <div className="secure-surface relative">
      <DynamicWatermark dense />
      <Link
        href="/properties"
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--foreground)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Property Master
      </Link>

      <PageHeader
        module="properties"
        title={property.buildingName}
        description={`${property.propertyName} · ${property.id} · ${property.address}`}
        actions={
          <>
            <StatusBadge status={property.status} />
            <GhostButton>Edit</GhostButton>
            <PrimaryButton module="proposal">
              <FileSpreadsheet className="h-4 w-4" /> Add to proposal
            </PrimaryButton>
          </>
        }
      />

      <div
        className="mb-6 h-48 overflow-hidden rounded-2xl border border-[var(--border)]"
        style={{
          background: `linear-gradient(135deg, hsl(${property.imageHue} 45% 28%), hsl(${property.imageHue + 40} 50% 18%))`,
        }}
      >
        <div className="flex h-full flex-col justify-end p-6">
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
            {property.developer}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
            <MapPin className="h-4 w-4" />
            {property.microMarket}, {property.city}
          </p>
        </div>
      </div>

      <div className="mb-4 flex gap-1 overflow-x-auto pb-1">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            type="button"
            className={cn(
              "shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition",
              i === 0
                ? "bg-[var(--mod-properties)] text-white"
                : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Overview" className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Property Type", property.propertyType],
              ["Building Grade", property.buildingGrade],
              ["Total Area", `${formatNumber(property.totalAreaSqft)} sf`],
              ["Available", `${formatNumber(property.availableAreaSqft)} sf`],
              ["Floors", String(property.floors)],
              ["Parking", `${property.parkingSlots} slots`],
              ["Occupancy", `${property.occupancyPct}%`],
              ["Country", property.country],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-[var(--border)] p-3">
                <p className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  {k}
                </p>
                <p className="mt-1 text-sm font-semibold">{v}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Commercial (confidential)">
          <div className="space-y-3">
            <div className="rounded-xl border border-[var(--mod-sales)]/30 bg-[var(--mod-sales)]/10 p-3">
              <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Asking rent
              </p>
              <p className="text-2xl font-semibold">₹{property.rentPsf}
                <span className="text-sm font-normal text-[var(--muted)]"> / sf / mo</span>
              </p>
            </div>
            {property.salePsf > 0 && (
              <div className="rounded-xl border border-[var(--border)] p-3">
                <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  Sale price
                </p>
                <p className="text-xl font-semibold">₹{formatNumber(property.salePsf)}
                  <span className="text-sm font-normal text-[var(--muted)]"> / sf</span>
                </p>
              </div>
            )}
            <p className="text-[11px] text-[var(--muted)]">
              Field-level ACL · watermarked · export gated
            </p>
          </div>
        </Panel>

        <Panel title="Nearby" className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <Nearby icon={TrainFront} label="Metro" value={property.nearbyMetro ?? "—"} />
            <Nearby icon={Plane} label="Airport" value={property.nearbyAirport ?? "—"} />
            <Nearby icon={Building2} label="Tech parks" value="Within micro-market cluster" />
            <Nearby icon={MapPin} label="Coordinates" value={`${property.latitude}, ${property.longitude}`} />
          </div>
        </Panel>

        <Panel title="Amenities">
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((a) => (
              <span
                key={a}
                className="rounded-lg bg-[var(--mod-properties)]/15 px-2.5 py-1 text-xs font-medium text-emerald-300"
              >
                {a}
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Nearby({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] p-3">
      <Icon className="mt-0.5 h-4 w-4 text-[var(--mod-properties)]" />
      <div>
        <p className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
          {label}
        </p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
