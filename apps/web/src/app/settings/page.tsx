import { ModulePlaceholder } from "@/components/ui/module-placeholder";

export default function Page() {
  return (
    <ModulePlaceholder
      module="settings"
      title="Settings & Security"
      description="Workspace, SSO/MFA, RBAC/ABAC, IP allowlists, device trust, and retention."
      bullets={[
        "Keycloak / Authentik OIDC",
        "RBAC + field-level policies",
        "IP & device trust",
        "Session monitoring",
        "Backup & DR runbooks",
      ]}
    />
  );
}
