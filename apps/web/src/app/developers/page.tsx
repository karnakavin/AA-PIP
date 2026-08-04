import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="developers"
      title="Developers"
      description="Developer master data, portfolios, and relationship history."
      bullets={[
        "Portfolio by developer",
        "Contact directory",
        "Pipeline projects",
        "SLA & exclusivity notes",
      ]}
    />
  );
}
