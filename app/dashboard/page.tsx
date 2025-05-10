"use client";

import Loading from "@/components/Loading";

// Dashboard components
import MetricCard from "@/components/Dashboard/MetricCard";
import RevenueChart from "@/components/Dashboard/RevenueChart";
import RecentSales from "@/components/Dashboard/RecentSales";
import TopProducts from "@/components/Dashboard/TopProducts";
import useDash from "@/Hooks/pages/Dashboard/useDash";

export default function DashboardPage() {
  const { loading, stats, recentSales, topProducts, salesData } = useDash();

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="bg-background mt-20 min-h-screen w-full p-3">
      <h1 className="mb-8 text-2xl font-bold">داشبورد مدیریت</h1>

      {/* Key Metrics */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="تعداد فاکتورها" value={stats.totalSales || 0} />
        <MetricCard title="مجموع درآمد" value={stats.totalRevenue || 0} />
        <MetricCard title="طلبات پرداخت نشده" value={stats.notPaidSales || 0} />
        <MetricCard title="ارزش دارایی ها" value={stats.totalAssetValue || 0} />
      </div>

      {/* Charts Row */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Chart Card */}
        <div className="card lg:col-span-3">
          <h2 className="mb-4 text-xl font-semibold">فروش ماه اخیر</h2>
          <RevenueChart data={salesData} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Sales Card */}
        <div className="card">
          <h2 className="mb-4 text-xl font-semibold">فروش‌های اخیر</h2>
          <RecentSales sales={recentSales} />
        </div>

        {/* Top Products Card */}
        <div className="card">
          <h2 className="mb-4 text-xl font-semibold">محصولات پرفروش</h2>
          <TopProducts products={topProducts} />
        </div>
      </div>
    </main>
  );
}
