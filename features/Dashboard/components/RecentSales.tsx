import React from "react";
import Link from "next/link";

import { formatDateAndTime } from "@/lib/utils/formatDateAndTime";

import { SalesDataType } from "@/types";

interface RecentSalesProps {
  sales: SalesDataType[];
}

const RecentSales: React.FC<RecentSalesProps> = ({ sales }) => {
  const recentSales = sales.slice(0, 5);

  if (!recentSales.length) {
    return <div className="py-8 text-center text-gray-500">هیچ فروشی ثبت نشده است</div>;
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-semibold text-gray-800">فروش‌های اخیر</h2>
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {recentSales.map((sale) => (
            <li key={sale.id} className="py-4 transition-colors duration-200 hover:bg-gray-50">
              <Link href={`/sales/${sale.id}`} className="flex items-center justify-between px-2">
                <div className="flex flex-col">
                  <span className="font-medium text-gray-900">
                    {sale.customer_name || "مشتری ناشناس"}
                  </span>
                  <span className="mt-1 text-sm text-gray-500">
                    {formatDateAndTime(sale.sale_date)}
                  </span>
                </div>
                <span className="font-medium text-gray-900">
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
        <div className="mt-6 text-center">
          <Link
            href="/sales"
            className="text-sm font-medium text-blue-600 transition-colors duration-200 hover:text-blue-700"
          >
            مشاهده همه فروش‌ها →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecentSales;
