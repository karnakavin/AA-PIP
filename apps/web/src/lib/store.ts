"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  sidebarCollapsed: boolean;
  theme: "dark" | "light";
  commandOpen: boolean;
  selectedPropertyIds: string[];
  toggleSidebar: () => void;
  setTheme: (theme: "dark" | "light") => void;
  setCommandOpen: (open: boolean) => void;
  togglePropertySelection: (id: string) => void;
  clearPropertySelection: () => void;
  setPropertySelection: (ids: string[]) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      theme: "dark",
      commandOpen: false,
      selectedPropertyIds: [],
      toggleSidebar: () =>
        set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setTheme: (theme) => set({ theme }),
      setCommandOpen: (commandOpen) => set({ commandOpen }),
      togglePropertySelection: (id) =>
        set((s) => ({
          selectedPropertyIds: s.selectedPropertyIds.includes(id)
            ? s.selectedPropertyIds.filter((x) => x !== id)
            : [...s.selectedPropertyIds, id],
        })),
      clearPropertySelection: () => set({ selectedPropertyIds: [] }),
      setPropertySelection: (ids) => set({ selectedPropertyIds: ids }),
    }),
    { name: "pip-app-shell", partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed, theme: s.theme }) }
  )
);

interface AuditEvent {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  riskScore: number;
}

interface SecurityState {
  captureAttempts: number;
  localEvents: AuditEvent[];
  logEvent: (action: string, detail: string, riskScore?: number) => void;
  registerCaptureAttempt: (detail: string) => void;
}

export const useSecurityStore = create<SecurityState>((set) => ({
  captureAttempts: 0,
  localEvents: [],
  logEvent: (action, detail, riskScore = 10) =>
    set((s) => ({
      localEvents: [
        {
          id: `local_${Date.now()}`,
          action,
          detail,
          timestamp: new Date().toISOString(),
          riskScore,
        },
        ...s.localEvents,
      ].slice(0, 50),
    })),
  registerCaptureAttempt: (detail) =>
    set((s) => ({
      captureAttempts: s.captureAttempts + 1,
      localEvents: [
        {
          id: `cap_${Date.now()}`,
          action: "SCREEN_CAPTURE_ATTEMPT",
          detail,
          timestamp: new Date().toISOString(),
          riskScore: 90,
        },
        ...s.localEvents,
      ].slice(0, 50),
    })),
}));
