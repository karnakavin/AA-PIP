import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="sales"
      title="Sales Pipeline"
      description="Sale listings, PSF trends, and deal stages for investment-grade assets."
      bullets={[
        "Sale PSF analytics",
        "Under-offer tracking",
        "Comparable sales",
        "Investor proposal packs",
      ]}
    />
  );
}
