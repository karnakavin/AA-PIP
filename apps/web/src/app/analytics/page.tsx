import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="analytics"
      title="Analytics"
      description="Deep-violet analytics workspace — trends, heat maps, and AI market insights."
      bullets={[
        "Interactive heat maps",
        "Absorption & vacancy trends",
        "AI market insights",
        "Saved analytic boards",
      ]}
    />
  );
}
