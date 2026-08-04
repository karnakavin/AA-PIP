import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="clients"
      title="Clients"
      description="Occupier & investor accounts feeding proposal and CRM workflows."
      bullets={[
        "Account hierarchy",
        "Requirement briefs",
        "Proposal history",
        "NDA-aware sharing",
      ]}
    />
  );
}
