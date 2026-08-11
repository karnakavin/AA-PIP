"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MODULE_META, type ModuleId } from "@/lib/modules";
import type { LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";

interface PageHeaderProps {
  module: ModuleId;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function PageHeader({
  module,
  title,
  description,
  actions,
}: PageHeaderProps) {
  const meta = MODULE_META[module];
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: meta.accent }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ color: meta.accent }}
          >
            {meta.label}
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted)]">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  module: ModuleId;
  icon: string;
  index?: number;
}

export function KpiCard({ label, value, delta, module, icon, index = 0 }: KpiCardProps) {
  const meta = MODULE_META[module];
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[icon] ?? Icons.Activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 backdrop-blur-xl"
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-50"
        style={{ background: meta.gradient }}
      />
      <div className="relative flex items-start justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg"
          style={{ background: meta.gradient }}
        >
          <Icon className="h-5 w-5" />
        </div>
        <span
          className="rounded-lg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
          style={{
            background: `${meta.accent}22`,
            color: meta.accent,
          }}
        >
          Live
        </span>
      </div>
      <p className="relative mt-4 text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
        {label}
      </p>
      <p className="relative mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        {value}
      </p>
      <p className="relative mt-1 text-xs text-[var(--muted)]">{delta}</p>
    </motion.div>
  );
}

export function Panel({
  children,
  className,
  title,
  action,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl",
        className
      )}
    >
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
          {title && (
            <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
          )}
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const map: Record<string, string> = {
    Available: "bg-emerald-500/15 text-emerald-300",
    "Partially Available": "bg-amber-500/15 text-amber-300",
    Leased: "bg-slate-500/20 text-slate-300",
    "Under Offer": "bg-orange-500/15 text-orange-300",
    Sold: "bg-rose-500/15 text-rose-300",
    "Pending Approval": "bg-lime-500/15 text-lime-300",
    Completed: "bg-emerald-500/15 text-emerald-300",
    Validating: "bg-sky-500/15 text-sky-300",
    Failed: "bg-red-500/15 text-red-300",
    "Rolled Back": "bg-slate-500/20 text-slate-300",
    Preview: "bg-violet-500/15 text-violet-300",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded-lg px-2 py-0.5 text-[11px] font-semibold",
        map[status] ?? "bg-slate-500/20 text-slate-300"
      )}
    >
      {status}
    </span>
  );
}

export function PrimaryButton({
  children,
  module = "dashboard",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { module?: ModuleId }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]",
        className
      )}
      style={{ background: MODULE_META[module].gradient }}
      {...props}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--surface-hover)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
