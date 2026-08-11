"use client";

import { useEffect } from "react";
import {
  Bell,
  Search,
  Sun,
  Moon,
  Command,
  Building2,
  CheckSquare,
  ChevronRight,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { CURRENT_USER } from "@/lib/mock-data";
import { MODULE_META, type ModuleId } from "@/lib/modules";
import { cn } from "@/lib/utils";

function breadcrumbFromPath(pathname: string) {
  const seg = pathname.split("/").filter(Boolean)[0] ?? "dashboard";
  const match = Object.entries(MODULE_META).find(([, m]) =>
    m.href.includes(seg)
  );
  return match ? match[1].label : "PIP";
}

export function Topbar() {
  const pathname = usePathname();
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const crumb = breadcrumbFromPath(pathname);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.classList.add("light");
    else root.classList.remove("light");
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCommandOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-4 px-4 transition-[margin]",
        collapsed ? "ml-[92px]" : "ml-[292px]"
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="hidden items-center gap-1.5 text-xs text-[var(--muted)] md:flex">
          <span>PIP</span>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-[var(--foreground)]">{crumb}</span>
        </div>

        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="glass group flex max-w-xl flex-1 items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-[var(--muted)] transition hover:border-[var(--border-strong)]"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="flex-1 truncate">
            Search properties, proposals, filters… or ask in plain English
          </span>
          <kbd className="hidden items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] font-medium sm:inline-flex">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs lg:flex">
          <Building2 className="h-3.5 w-3.5 text-[var(--mod-properties)]" />
          <span className="max-w-[140px] truncate text-[var(--muted)]">
            {CURRENT_USER.building}
          </span>
        </div>

        <button
          type="button"
          className="relative rounded-xl p-2 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          aria-label="Tasks"
        >
          <CheckSquare className="h-4.5 w-4.5 h-[18px] w-[18px]" />
        </button>

        <button
          type="button"
          className="relative rounded-xl p-2 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sky-400" />
        </button>

        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="rounded-xl p-2 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="h-[18px] w-[18px]" />
          ) : (
            <Moon className="h-[18px] w-[18px]" />
          )}
        </button>

        <div className="ml-1 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1 pl-1 pr-3">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
            style={{ background: "var(--mod-clients-grad)" }}
          >
            KR
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-xs font-semibold leading-tight">
              {CURRENT_USER.name}
            </p>
            <p className="truncate text-[10px] text-[var(--muted)]">
              {CURRENT_USER.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export function moduleAccent(id: ModuleId) {
  return MODULE_META[id].accent;
}
