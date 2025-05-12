import RevenueCard from "./RevenueCard";

interface RevenueStatsProps {
  totalSales: number;
  totalRevenue: number;
  avgOrderValue: number;
  paidPercentage: number;
}

export default function RevenueStats({ totalSales, totalRevenue, avgOrderValue, paidPercentage }: RevenueStatsProps) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <RevenueCard title="کل فروش" value={totalSales} icon="🛒" context="در دوره انتخاب شده" />
      <RevenueCard
        title="مجموع درآمد"
        value={`${totalRevenue.toLocaleString()} تومان`}
        icon="💰"
        context="در دوره انتخاب شده"
      />
      <RevenueCard
        title="میانگین سفارش"
        value={`${avgOrderValue.toLocaleString()} تومان`}
        icon="📊"
        context="در دوره انتخاب شده"
      />
      <RevenueCard title="درصد پرداخت شده" value={`${paidPercentage}%`} icon="✅" context="از کل سفارشات" />
    </div>
  );
}
