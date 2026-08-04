import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="leasing"
      title="Leasing Inventory"
      description="Availability, asking rents, fit-outs, and lease comps — synchronized from Property Master."
      bullets={[
        "Floor-wise availability timelines",
        "Rent roll & escalation models",
        "Vacancy heat maps",
        "Broker share workflows",
      ]}
    />
  );
}
