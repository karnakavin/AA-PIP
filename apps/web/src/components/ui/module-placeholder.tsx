import {
  PageHeader,
  Panel,
} from "@/components/ui/primitives";
import type { ModuleId } from "@/lib/modules";
import { MODULE_META } from "@/lib/modules";

export function ModulePlaceholder({
  module,
  title,
  description,
  bullets,
}: {
  module: ModuleId;
  title: string;
  description: string;
  bullets: string[];
}) {
  const meta = MODULE_META[module];
  return (
    <div>
      <PageHeader module={module} title={title} description={description} />
      <Panel>
        <div
          className="mb-4 h-1.5 w-24 rounded-full"
          style={{ background: meta.gradient }}
        />
        <p className="mb-4 text-sm text-[var(--muted)]">
          Module scaffolded for enterprise rollout. Wired to shared shell,
          design tokens, security guard, and navigation.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {bullets.map((b) => (
            <li
              key={b}
              className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm"
            >
              <span
                className="mr-2 inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: meta.accent }}
              />
              {b}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
