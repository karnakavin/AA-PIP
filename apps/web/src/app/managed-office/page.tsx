import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="managed"
      title="Managed Office"
      description="Seat inventory, operators, and ready-to-move suites across micro-markets."
      bullets={[
        "Seat & cabin inventory",
        "Operator rate cards",
        "Immediate availability filters",
        "HSR / CBD presets",
      ]}
    />
  );
}
