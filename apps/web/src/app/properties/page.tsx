"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileSpreadsheet, Plus, UploadCloud } from "lucide-react";
import {
  PageHeader,
  PrimaryButton,
  GhostButton,
  Panel,
} from "@/components/ui/primitives";
import { FilterBuilder, type FilterGroup } from "@/components/filters/filter-builder";
import { PropertyGrid } from "@/components/properties/property-grid";
import { DynamicWatermark } from "@/components/security/secure-surface";
import { PROPERTIES } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { useSecurityStore } from "@/lib/store";

export default function PropertiesPage() {
  const [filtered, setFiltered] = useState(PROPERTIES);
  const selected = useAppStore((s) => s.selectedPropertyIds);
  const logEvent = useSecurityStore((s) => s.logEvent);

  const apply = (groups: FilterGroup[], nl: string) => {
    logEvent("SEARCH", nl || JSON.stringify(groups), 10);
    let result = [...PROPERTIES];
    const flat = groups.flatMap((g) => g.rules);
    for (const rule of flat) {
      if (rule.field === "City" && rule.value) {
        result = result.filter((p) =>
          p.city.toLowerCase().includes(rule.value.toLowerCase())
        );
      }
      if (rule.field === "Building Grade" && rule.value) {
        const grades = rule.value.split(",").map((s) => s.trim());
        result = result.filter((p) => grades.includes(p.buildingGrade));
      }
      if (rule.field === "Status" && rule.value) {
        result = result.filter((p) =>
          p.status.toLowerCase().includes(rule.value.toLowerCase())
        );
      }
      if (rule.field === "Rent PSF" && rule.op === "lt" && rule.value) {
        result = result.filter((p) => p.rentPsf < Number(rule.value));
      }
    }
    if (nl.toLowerCase().includes("whitefield")) {
      result = result.filter((p) =>
        p.microMarket.toLowerCase().includes("whitefield")
      );
    }
    if (nl.toLowerCase().includes("managed")) {
      result = result.filter((p) => p.propertyType === "Managed Office");
    }
    setFiltered(result);
  };

  const selectedCount = useMemo(() => selected.length, [selected]);

  return (
    <div className="secure-surface relative">
      <DynamicWatermark />
      <PageHeader
        module="properties"
        title="Property Master"
        description="System of record for every building, floor, commercial term, and nearby amenity — built for millions of rows, not 20 GB spreadsheets."
        actions={
          <>
            <Link href="/uploads">
              <GhostButton>
                <UploadCloud className="h-4 w-4" /> Import
              </GhostButton>
            </Link>
            <GhostButton>
              <Plus className="h-4 w-4" /> Add property
            </GhostButton>
            <Link href="/proposals">
              <PrimaryButton module="proposal" disabled={selectedCount === 0}>
                <FileSpreadsheet className="h-4 w-4" />
                Proposal ({selectedCount})
              </PrimaryButton>
            </Link>
          </>
        }
      />

      <Panel className="mb-4" title="Advanced filters">
        <FilterBuilder onApply={apply} />
      </Panel>

      <PropertyGrid data={filtered} />
    </div>
  );
}
