"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  KeyRound,
  BadgeDollarSign,
  Briefcase,
  HardHat,
  Users,
  Handshake,
  FileBarChart2,
  LineChart,
  Images,
  ScrollText,
  FileSpreadsheet,
  UploadCloud,
  CheckCircle2,
  Bell,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  Star,
  Pin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import type { ModuleId } from "@/lib/modules";
import { MODULE_META } from "@/lib/modules";

const NAV: { id: ModuleId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", icon: LayoutDashboard },
  { id: "properties", icon: Building2 },
  { id: "proposal", icon: FileSpreadsheet },
  { id: "uploads", icon: UploadCloud },
  { id: "leasing", icon: KeyRound },
  { id: "sales", icon: BadgeDollarSign },
  { id: "managed", icon: Briefcase },
  { id: "developers", icon: HardHat },
  { id: "clients", icon: Users },
  { id: "brokers", icon: Handshake },
  { id: "media", icon: Images },
  { id: "analytics", icon: LineChart },
  { id: "reports", icon: FileBarChart2 },
  { id: "approvals", icon: CheckCircle2 },
  { id: "activity", icon: ScrollText },
  { id: "notifications", icon: Bell },
  { id: "settings", icon: Settings },
];

const FAVORITES = ["properties", "proposal", "uploads"] as ModuleId[];

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className="fixed left-3 top-3 bottom-3 z-40 flex flex-col overflow-hidden rounded-2xl glass-strong"
    >
      <div className="flex items-center gap-3 px-4 py-5">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
          style={{ background: "var(--mod-proposal-grad)" }}
        >
          AA
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="min-w-0"
            >
              <p className="truncate font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight">
                Address Advisors
              </p>
              <p className="truncate text-[11px] text-[var(--muted)]">
                PIP Enterprise · v1.0
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!collapsed && (
        <div className="mx-3 mb-3 rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-3 py-2">
          <p className="text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Workspace
          </p>
          <p className="truncate text-sm font-medium">HQ · Bengaluru</p>
        </div>
      )}

      {!collapsed && (
        <div className="mb-2 px-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            <Star className="h-3 w-3" /> Favorites
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FAVORITES.map((id) => (
              <Link
                key={id}
                href={MODULE_META[id].href}
                className="rounded-lg px-2 py-1 text-[11px] font-medium"
                style={{
                  background: `${MODULE_META[id].accent}22`,
                  color: MODULE_META[id].accent,
                }}
              >
                {MODULE_META[id].label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-3">
        {NAV.map(({ id, icon: Icon }) => {
          const meta = MODULE_META[id];
          const active =
            pathname === meta.href || pathname.startsWith(meta.href + "/");
          return (
            <Link
              key={id}
              href={meta.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "text-white"
                  : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
              )}
              style={
                active
                  ? { background: meta.gradient }
                  : undefined
              }
              title={meta.label}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-110",
                  active && "drop-shadow"
                )}
              />
              {!collapsed && (
                <span className="truncate font-medium">{meta.label}</span>
              )}
              {!collapsed && id === "properties" && (
                <Pin className="ml-auto h-3 w-3 opacity-50" />
              )}
              {id === "notifications" && !collapsed && (
                <span className="ml-auto rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                  5
                </span>
              )}
              {id === "approvals" && !collapsed && (
                <span className="ml-auto rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                  1
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={toggleSidebar}
        className="m-3 flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-2 text-xs text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
      >
        {collapsed ? (
          <ChevronsRight className="h-4 w-4" />
        ) : (
          <>
            <ChevronsLeft className="h-4 w-4" />
            Collapse
          </>
        )}
      </button>
    </motion.aside>
  );
}
