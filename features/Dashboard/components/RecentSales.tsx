import React from "react";
import Link from "next/link";

import { formatDateAndTime } from "@/lib/utils/formatDateAndTime";

import { SalesDataType } from "@/types";

interface RecentSalesProps {
  sales: SalesDataType;
}

const RecentSales: React.FC<RecentSalesProps> = ({ sales }) => {
  const recentSales = sales.slice(0, 5);

  if (!recentSales.length) {
    return <div className="text-text-light py-8 text-center">هیچ فروشی ثبت نشده است</div>;
  }

  return (
    <div className="card">
      <h2 className="mb-4 text-xl font-semibold">فروش‌های اخیر</h2>
      <div className="overflow-hidden">
        <ul className="divide-card-border divide-y">
          {recentSales.map((sale) => (
            <li key={sale.id} className="py-4">
              <Link href={`/sales/${sale.id}`} className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">{sale.customer_name || "مشتری ناشناس"}</span>

                  <span className="text-text-light text-sm">{formatDateAndTime(sale.sale_date)}</span>
                </div>

                <span className="font-medium">
                  {sale.sale_items

                    .reduce(
                      (total: number, item: { product: { price: number }; quantity: number }) =>
                        total + item.product.price * item.quantity,
                      0,
                    )
                    .toLocaleString("fa-IR")}
                  تومان
                </span>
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
    </div>
  );
};

export default RecentSales;
