export type ModuleId =
  | "dashboard"
  | "properties"
  | "leasing"
  | "sales"
  | "managed"
  | "developers"
  | "clients"
  | "brokers"
  | "reports"
  | "analytics"
  | "media"
  | "activity"
  | "proposal"
  | "uploads"
  | "approvals"
  | "notifications"
  | "settings";

export const MODULE_META: Record<
  ModuleId,
  { label: string; accent: string; gradient: string; href: string }
> = {
  dashboard: {
    label: "Dashboard",
    accent: "var(--mod-dashboard)",
    gradient: "var(--mod-dashboard-grad)",
    href: "/dashboard",
  },
  properties: {
    label: "Properties",
    accent: "var(--mod-properties)",
    gradient: "var(--mod-properties-grad)",
    href: "/properties",
  },
  leasing: {
    label: "Leasing",
    accent: "var(--mod-leasing)",
    gradient: "var(--mod-leasing-grad)",
    href: "/leasing",
  },
  sales: {
    label: "Sales",
    accent: "var(--mod-sales)",
    gradient: "var(--mod-sales-grad)",
    href: "/sales",
  },
  managed: {
    label: "Managed Office",
    accent: "var(--mod-managed)",
    gradient: "var(--mod-managed-grad)",
    href: "/managed-office",
  },
  developers: {
    label: "Developers",
    accent: "var(--mod-developers)",
    gradient: "var(--mod-developers-grad)",
    href: "/developers",
  },
  clients: {
    label: "Clients",
    accent: "var(--mod-clients)",
    gradient: "var(--mod-clients-grad)",
    href: "/clients",
  },
  brokers: {
    label: "Brokers",
    accent: "var(--mod-brokers)",
    gradient: "var(--mod-brokers-grad)",
    href: "/brokers",
  },
  reports: {
    label: "Reports",
    accent: "var(--mod-reports)",
    gradient: "var(--mod-reports-grad)",
    href: "/reports",
  },
  analytics: {
    label: "Analytics",
    accent: "var(--mod-analytics)",
    gradient: "var(--mod-analytics-grad)",
    href: "/analytics",
  },
  media: {
    label: "Media Library",
    accent: "var(--mod-media)",
    gradient: "var(--mod-media-grad)",
    href: "/media",
  },
  activity: {
    label: "Activity Logs",
    accent: "var(--mod-activity)",
    gradient: "var(--mod-activity-grad)",
    href: "/activity",
  },
  proposal: {
    label: "Proposal Center",
    accent: "var(--mod-proposal)",
    gradient: "var(--mod-proposal-grad)",
    href: "/proposals",
  },
  uploads: {
    label: "Import Engine",
    accent: "var(--mod-uploads)",
    gradient: "var(--mod-uploads-grad)",
    href: "/uploads",
  },
  approvals: {
    label: "Approvals",
    accent: "var(--mod-approvals)",
    gradient: "var(--mod-approvals-grad)",
    href: "/approvals",
  },
  notifications: {
    label: "Notifications",
    accent: "var(--mod-notifications)",
    gradient: "var(--mod-notifications-grad)",
    href: "/notifications",
  },
  settings: {
    label: "Settings",
    accent: "var(--mod-settings)",
    gradient: "var(--mod-settings-grad)",
    href: "/settings",
  },
};
