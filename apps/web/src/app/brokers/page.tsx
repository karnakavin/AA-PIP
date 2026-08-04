import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="brokers"
      title="Brokers"
      description="Channel partners, co-brokes, and commission structures."
      bullets={[
        "Broker network",
        "Co-broke agreements",
        "Lead attribution",
        "Payout reports",
      ]}
    />
  );
}
