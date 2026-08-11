import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="notifications"
      title="Notifications"
      description="Real-time in-app, email, Teams, and Slack — WhatsApp on the roadmap."
      bullets={[
        "In-app inbox",
        "Email digests",
        "Teams / Slack webhooks",
        "Preference center",
      ]}
    />
  );
}
