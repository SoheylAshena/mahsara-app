import React from "react";
import Link from "next/link";

interface Sale {
  id: string;
  sale_date: string;
  customer_name?: string;
  totalSaleAmount: number;
}

interface RecentSalesProps {
  sales: Sale[];
}

const RecentSales: React.FC<RecentSalesProps> = ({ sales }) => {
  if (!sales.length) {
    return <div className="text-text-light py-8 text-center">هیچ فروشی ثبت نشده است</div>;
  }

  const formatDateAndTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="overflow-hidden">
      <ul className="divide-card-border divide-y">
        {sales.map((sale) => (
          <li key={sale.id} className="py-4">
            <Link href={`/sales/${sale.id}`} className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-medium">{sale.customer_name || "مشتری ناشناس"}</span>

                <span className="text-text-light text-sm">{formatDateAndTime(sale.sale_date)}</span>
              </div>

              <span className="font-medium">{sale.totalSaleAmount.toLocaleString("fa-IR")} تومان</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-center">
        <Link href="/sales" className="text-primary hover:text-primary-dark text-sm font-medium">
          مشاهده همه فروش‌ها →
        </Link>
      </div>
    </div>
  );
};

export default RecentSales;
