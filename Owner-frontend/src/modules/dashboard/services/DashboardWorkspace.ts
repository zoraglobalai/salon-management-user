export type DashboardNavigationItem = {
  label: string;
  to: string;
  icon: string;
};

export type DashboardWorkspaceConfig = {
  title: string;
  subtitle: string;
  navigation: DashboardNavigationItem[];
};

const getBaseNavigation = (): DashboardNavigationItem[] => [
  { label: "Dashboard", to: "/dashboard", icon: "[]" },
  { label: "Sales", to: "/dashboard/sales/pos", icon: "💰" },
  { label: "Sales History", to: "/dashboard/sales/history", icon: "📜" },
  { label: "Clients", to: "/dashboard/clients", icon: "()" },
  { label: "Staff", to: "/dashboard/staff", icon: "<>" },
  { label: "Services", to: "/dashboard/services", icon: "#" },
  { label: "Inventory", to: "/dashboard/inventory", icon: "%" },
  { label: "WhatsApp", to: "/dashboard/automation", icon: "*" },
  { label: "Reports", to: "/dashboard/reports", icon: "=" },
  { label: "Settings", to: "/dashboard/settings", icon: "@" },
];

export function getDashboardWorkspaceConfig(isManager: boolean, isMonitorView: boolean): DashboardWorkspaceConfig {
  const navigation = getBaseNavigation();

  if (!isManager) {
    navigation.push({ label: "Managers", to: "/dashboard/managers", icon: "👤" });
  }

  return {
    title: isManager ? "Location Operations" : (isMonitorView ? "Multi-Location Overview" : "Business Overview"),
    subtitle: isManager ? "Location management" : "Business operations",
    navigation,
  };
}
