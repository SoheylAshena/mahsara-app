import SalesChart from "./SalesChart";
import MonthlyComparison from "./MonthlyComparison";

interface Sale {
  id: string;
  sale_date: string;
  total_amount: number;
  customer_name?: string;
  paid: boolean;
  items?: Array<{
    product_id: string;
    quantity: number;
  }>;
}

interface ChartsSectionProps {
  salesData: Sale[];
  periodLabel: string;
}

export default function ChartsSection({ salesData, periodLabel }: ChartsSectionProps) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="card lg:col-span-2">
        <h2 className="mb-4 text-xl font-semibold">روند فروش</h2>
        <div className="h-80">
          <SalesChart data={salesData} period={periodLabel} />
        </div>
      </div>
      <div className="card">
        <h2 className="mb-4 text-xl font-semibold">مقایسه ماهانه</h2>
        <MonthlyComparison />
      </div>
    </div>
  );
}
