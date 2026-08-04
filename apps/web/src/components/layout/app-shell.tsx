"use client";

import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { CommandPalette } from "./command-palette";
import {
  CaptureAlertBanner,
  SecurityGuard,
} from "@/components/security/secure-surface";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const collapsed = useAppStore((s) => s.sidebarCollapsed);

  return (
    <SecurityGuard>
      <div className="app-mesh min-h-screen">
        <Sidebar />
        <Topbar />
        <main
          className={cn(
            "relative px-4 pb-10 pt-2 transition-[margin]",
            collapsed ? "ml-[92px]" : "ml-[292px]"
          )}
        >
          {children}
        </main>
        <CommandPalette />
        <CaptureAlertBanner />
      </div>
    </SecurityGuard>
  );
}
