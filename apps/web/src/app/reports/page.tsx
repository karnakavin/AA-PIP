import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="reports"
      title="Reports"
      description="Executive, property, sales, proposal, occupancy, and custom report packs."
      bullets={[
        "Scheduled report packs",
        "Export PDF / PPT / Excel / CSV",
        "Row-level security on datasets",
        "Watermarked downloads",
      ]}
    />
  );
}
