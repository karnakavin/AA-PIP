"use client";

import { useEffect, useMemo } from "react";
import { CURRENT_USER } from "@/lib/mock-data";
import { useSecurityStore } from "@/lib/store";

interface WatermarkProps {
  dense?: boolean;
}

export function DynamicWatermark({ dense = false }: WatermarkProps) {
  const stamp = useMemo(() => {
    const ts = new Date().toISOString().slice(0, 19).replace("T", " ");
    return `${CURRENT_USER.email} · ${CURRENT_USER.employeeId} · ${ts} · CONFIDENTIAL`;
  }, []);

  const cells = dense ? 48 : 24;

  return (
    <div className="watermark-layer no-print" aria-hidden>
      {Array.from({ length: cells }).map((_, i) => {
        const row = Math.floor(i / 6);
        const col = i % 6;
        return (
          <span
            key={i}
            style={{
              top: `${row * 22 + 8}%`,
              left: `${col * 18 - 5}%`,
            }}
          >
            {stamp}
          </span>
        );
      })}
    </div>
  );
}

/** Defense-in-depth: detect capture APIs, log attempts, deter casual exfil. */
export function SecurityGuard({ children }: { children: React.ReactNode }) {
  const registerCaptureAttempt = useSecurityStore((s) => s.registerCaptureAttempt);
  const logEvent = useSecurityStore((s) => s.logEvent);

  useEffect(() => {
    logEvent("SESSION_START", "Secure workspace session established", 5);

    const mediaDevices = navigator.mediaDevices;
    const originalGetDisplayMedia =
      mediaDevices && typeof mediaDevices.getDisplayMedia === "function"
        ? mediaDevices.getDisplayMedia.bind(mediaDevices)
        : null;

    if (mediaDevices && originalGetDisplayMedia) {
      mediaDevices.getDisplayMedia = async () => {
        registerCaptureAttempt(
          "Blocked getDisplayMedia() on classified PIP surface"
        );
        throw new DOMException(
          "Screen capture is not permitted on Address Advisors PIP.",
          "NotAllowedError"
        );
      };
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === "printscreen") {
        registerCaptureAttempt("PrintScreen key detected");
        e.preventDefault();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && ["s", "p", "i"].includes(key)) {
        registerCaptureAttempt(`Blocked shortcut Ctrl/Cmd+Shift+${key.toUpperCase()}`);
        e.preventDefault();
      }
      if ((e.ctrlKey || e.metaKey) && key === "p") {
        registerCaptureAttempt("Blocked print shortcut on secure surface");
        e.preventDefault();
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".secure-surface")) {
        e.preventDefault();
        logEvent("CONTEXT_MENU_BLOCKED", "Right-click blocked on secure surface", 15);
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        logEvent("VISIBILITY_HIDDEN", "Tab hidden — possible capture tool", 20);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (mediaDevices && originalGetDisplayMedia) {
        mediaDevices.getDisplayMedia = originalGetDisplayMedia;
      }
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [logEvent, registerCaptureAttempt]);

  return <>{children}</>;
}

export function CaptureAlertBanner() {
  const attempts = useSecurityStore((s) => s.captureAttempts);
  if (attempts === 0) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[100] max-w-sm rounded-xl border border-red-500/40 bg-red-950/90 px-4 py-3 text-sm text-red-100 shadow-soft backdrop-blur-xl">
      <p className="font-semibold text-red-300">Security alert</p>
      <p className="mt-1 text-red-100/80">
        {attempts} screen-capture attempt{attempts > 1 ? "s" : ""} blocked and
        logged to immutable audit.
      </p>
    </div>
  );
}
