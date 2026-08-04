"use client";

import { useState } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Shield,
} from "lucide-react";
import {
  PageHeader,
  Panel,
  PrimaryButton,
  GhostButton,
  StatusBadge,
} from "@/components/ui/primitives";
import { IMPORT_BATCHES } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import { useSecurityStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const STEPS = [
  "Upload",
  "Validate",
  "Preview",
  "Map columns",
  "Duplicates",
  "Approval",
  "Promote",
];

export default function UploadsPage() {
  const [dragOver, setDragOver] = useState(false);
  const [step, setStep] = useState(0);
  const logEvent = useSecurityStore((s) => s.logEvent);

  return (
    <div>
      <PageHeader
        module="uploads"
        title="Import Engine"
        description="Stream 20 GB+ Excel/CSV/JSON into staging without loading workbooks into memory. Validate, map, detect duplicates, approve, promote — with full rollback."
        actions={
          <PrimaryButton
            module="uploads"
            onClick={() => {
              logEvent("UPLOAD", "Opened import wizard", 20);
              setStep(1);
            }}
          >
            <UploadCloud className="h-4 w-4" /> Start import
          </PrimaryButton>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-semibold",
              i <= step
                ? "bg-[var(--mod-uploads)]/20 text-lime-300"
                : "bg-[var(--surface)] text-[var(--muted)]"
            )}
          >
            {i + 1}. {s}
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Resumable upload dropzone">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              setStep(2);
              logEvent(
                "UPLOAD",
                `Staged file(s): ${Array.from(e.dataTransfer.files)
                  .map((f) => f.name)
                  .join(", ") || "demo drop"}`,
                35
              );
            }}
            className={cn(
              "flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition",
              dragOver
                ? "border-[var(--mod-uploads)] bg-[var(--mod-uploads)]/10"
                : "border-[var(--border)] bg-[var(--background)]/30"
            )}
          >
            <div
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white"
              style={{ background: "var(--mod-uploads-grad)" }}
            >
              <UploadCloud className="h-7 w-7" />
            </div>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Drop Excel, CSV, JSON, XML, or ODS
            </p>
            <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
              Multipart / Tus resumable upload to MinIO staging. Parser streams
              row chunks — the API never materializes a 20 GB workbook in RAM.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["XLSX", "CSV", "JSON", "XML", "ODS"].map((f) => (
                <span
                  key={f}
                  className="rounded-lg border border-[var(--border)] px-2 py-1 text-[11px] font-semibold text-[var(--muted)]"
                >
                  {f}
                </span>
              ))}
            </div>
            <GhostButton
              className="mt-5"
              onClick={() => {
                setStep(3);
                logEvent("UPLOAD", "Demo mapping flow started", 25);
              }}
            >
              <FileSpreadsheet className="h-4 w-4" /> Simulate column mapping
            </GhostButton>
          </div>

          {step >= 3 && (
            <div className="mt-4 rounded-xl border border-[var(--border)] p-4">
              <p className="mb-3 text-sm font-semibold">Column mapping preview</p>
              <div className="grid gap-2 text-xs md:grid-cols-2">
                {[
                  ["Building Name", "building_name → Property.BuildingName"],
                  ["Developer", "developer → Property.DeveloperId"],
                  ["Micro Market", "micromarket → Property.MicroMarket"],
                  ["Rent PSF", "rent → Commercial.AskingRentPsf"],
                  ["Lat / Lng", "lat,lng → Geo.Point (PostGIS)"],
                  ["Grade", "grade → Property.BuildingGrade"],
                ].map(([src, dest]) => (
                  <div
                    key={src}
                    className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2"
                  >
                    <span className="text-[var(--muted)]">{src}</span>
                    <span className="font-mono text-lime-300">{dest}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 text-xs text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" /> 3,118 validation errors highlighted
                </div>
                <div className="flex items-center gap-1.5 text-xs text-sky-300">
                  <Shield className="h-3.5 w-3.5" /> 1,204 duplicate candidates
                </div>
              </div>
            </div>
          )}
        </Panel>

        <Panel title="Engine guarantees">
          <ul className="space-y-3 text-sm text-[var(--muted)]">
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-400" />
              Streaming parse — constant memory
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-400" />
              Staging tables + batch ID rollback
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-400" />
              Fuzzy duplicate detection
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-400" />
              Approval workflow before promote
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-400" />
              SignalR progress for multi-hour jobs
            </li>
            <li className="flex gap-2">
              <RotateCcw className="h-4 w-4 shrink-0 text-[var(--mod-activity)]" />
              One-click rollback of any batch
            </li>
          </ul>
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="Import history">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  <th className="pb-2">Batch</th>
                  <th className="pb-2">File</th>
                  <th className="pb-2">Size</th>
                  <th className="pb-2">Rows</th>
                  <th className="pb-2">Errors</th>
                  <th className="pb-2">Dupes</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">By</th>
                </tr>
              </thead>
              <tbody>
                {IMPORT_BATCHES.map((b) => (
                  <tr key={b.id} className="border-t border-[var(--border)]">
                    <td className="py-3 font-mono text-xs">{b.id}</td>
                    <td className="py-3">{b.fileName}</td>
                    <td className="py-3 text-[var(--muted)]">{b.sizeLabel}</td>
                    <td className="py-3">{formatNumber(b.rowsTotal)}</td>
                    <td className="py-3 text-amber-300">{formatNumber(b.rowsError)}</td>
                    <td className="py-3">{formatNumber(b.duplicates)}</td>
                    <td className="py-3">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="py-3 text-[var(--muted)]">{b.uploadedBy}</td>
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
