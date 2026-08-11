import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="approvals"
      title="Approvals"
      description="Import promotions, exports, and proposal QA gated by role."
      bullets={[
        "Import batch approvals",
        "Export permission requests",
        "Proposal brand QA",
        "Escalation paths",
      ]}
    />
  );
}
