import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="media"
      title="Media Library"
      description="Images, drone footage, brochures, legal docs, 360 tours, and floor plans — versioned and AI-tagged."
      bullets={[
        "Categorized assets",
        "AI tagging & OCR",
        "Compression & CDN",
        "Version history",
      ]}
    />
  );
}
