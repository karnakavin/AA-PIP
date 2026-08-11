"use client";

import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Building2,
  FileSpreadsheet,
  UploadCloud,
  LayoutDashboard,
  ScrollText,
  Search,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { PROPERTIES } from "@/lib/mock-data";

export function CommandPalette() {
  const open = useAppStore((s) => s.commandOpen);
  const setOpen = useAppStore((s) => s.setCommandOpen);
  const router = useRouter();

  if (!open) return null;

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 pt-[12vh] backdrop-blur-sm">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
      />
      <Command
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-soft"
        label="Global command palette"
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <Command.Input
            placeholder="Type a command or search… e.g. Office in Whitefield below ₹100"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-foreground)]"
            autoFocus
          />
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-[var(--muted)]">
            No results. Try natural language: “300 seats near metro”
          </Command.Empty>

          <Command.Group heading="Navigate" className="px-2 py-1 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            <Item icon={LayoutDashboard} label="Dashboard" onSelect={() => go("/dashboard")} />
            <Item icon={Building2} label="Property Master" onSelect={() => go("/properties")} />
            <Item icon={FileSpreadsheet} label="Proposal Center" onSelect={() => go("/proposals")} />
            <Item icon={UploadCloud} label="Import Engine" onSelect={() => go("/uploads")} />
            <Item icon={ScrollText} label="Activity Logs" onSelect={() => go("/activity")} />
          </Command.Group>

          <Command.Group heading="Properties" className="mt-2 px-2 py-1 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            {PROPERTIES.slice(0, 5).map((p) => (
              <Command.Item
                key={p.id}
                value={`${p.buildingName} ${p.microMarket} ${p.city}`}
                onSelect={() => go(`/properties/${p.id}`)}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm aria-selected:bg-[var(--surface-hover)]"
              >
                <Building2 className="h-4 w-4 text-[var(--mod-properties)]" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{p.buildingName}</p>
                  <p className="truncate text-xs text-[var(--muted)]">
                    {p.microMarket} · {p.city} · Grade {p.buildingGrade}
                  </p>
                </div>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}

function Item({
  icon: Icon,
  label,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={label}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm text-[var(--foreground)] aria-selected:bg-[var(--surface-hover)]"
    >
      <Icon className="h-4 w-4 text-[var(--muted)]" />
      {label}
    </Command.Item>
  );
}
