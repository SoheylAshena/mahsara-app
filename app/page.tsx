import RevenueChart from "@/features/Dashboard/components/RevenueChart";
import MetricSection from "@/features/Dashboard/components/MetricSection";
import getDashboardData from "@/features/Dashboard/utils/getDashboardData";
import RecentSales from "@/features/Dashboard/components/RecentSales";
import TopProducts from "@/features/Dashboard/components/TopProducts";

const DashboardPage = async () => {
  const { sales, products, saleItems } = await getDashboardData();

  return (
    <main className="bg-background min-h-screen w-full p-5 max-md:pt-20">
      <MetricSection data={{ sales, products, saleItems }} />
      <RevenueChart data={sales} />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentSales sales={sales} />
        <TopProducts products={products} saleItems={saleItems} />
      </div>
    </main>
  );
};

export const dynamic = "force-dynamic";

export default DashboardPage;
