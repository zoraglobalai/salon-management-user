import { DashboardSnapshot } from "../../../shared/components/DashboardSnapshot";
import { DashboardDailySalesSummary } from "./DashboardDailySalesSummary";

export function DashboardSummary() {
  return (
    <>
      <DashboardSnapshot
        blueprints={[
          { label: "Total Sales", value: (metrics) => `\u20B9${metrics.revenue ?? 0}` },
          { label: "Today's revenue", value: (metrics) => `\u20B9${metrics.todayRevenue ?? 0}` },
          { label: "Repeat clients", value: (metrics) => `${metrics.repeatClients ?? 0} clients` },
          { label: "No-shows", value: (metrics) => `${metrics.noShows ?? 0} customers` },
        ]}
      />

      <DashboardDailySalesSummary />
    </>
  );
}
