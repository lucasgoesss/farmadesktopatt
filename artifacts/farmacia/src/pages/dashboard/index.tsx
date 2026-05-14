import {
  useGetDashboardSummary,
  useGetDashboardRecentSales,
  useGetDashboardTopProducts,
} from "@workspace/api-client-react";
import { KpiCards } from "./kpi-cards";
import { RecentSales } from "./recent-sales";
import { TopProducts } from "./top-products";

export default function Dashboard() {
  const { data: summary, isLoading: loadingSummary } = useGetDashboardSummary();
  const { data: recentSales } = useGetDashboardRecentSales();
  const { data: topProducts } = useGetDashboardTopProducts();

  return (
    <div className="space-y-6">
      <KpiCards summary={summary} isLoading={loadingSummary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentSales sales={recentSales as never} />
        <TopProducts products={topProducts} />
      </div>
    </div>
  );
}
