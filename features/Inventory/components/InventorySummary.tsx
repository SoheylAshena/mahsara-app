import React from "react";
import { ProductsDataType } from "@/types";

interface InventorySummaryProps {
  products: ProductsDataType[];
}

const InventorySummary: React.FC<InventorySummaryProps> = ({ products }) => {
  const totalProducts = products.length;
  const totalItems = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock < 5).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const totalValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const summaryItems = [
    {
      label: "تعداد نوع محصول",
      value: totalProducts,
      bgClass: "from-blue-50 to-blue-100",
      iconClass: "bg-blue-200 text-blue-700",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
          />
        </svg>
      ),
    },
    {
      label: "کل موجودی",
      value: totalItems,
      bgClass: "from-emerald-50 to-emerald-100",
      iconClass: "bg-emerald-200 text-emerald-700",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      label: "محصولات با موجودی کم",
      value: lowStockCount,
      bgClass: "from-amber-50 to-amber-100",
      iconClass: "bg-amber-200 text-amber-700",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      ),
    },
    {
      label: "محصولات تمام شده",
      value: outOfStockCount,
      bgClass: "from-rose-50 to-rose-100",
      iconClass: "bg-rose-200 text-rose-700",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      label: "ارزش کل موجودی",
      value: totalValue,
      bgClass: "from-violet-50 to-violet-100",
      iconClass: "bg-violet-200 text-violet-700",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:mb-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
      {summaryItems.map((item, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${item.bgClass} rounded-xl border border-white p-5 shadow-md sm:p-6`}
        >
          <div className="flex h-full flex-col items-center justify-between text-center">
            <div
              className={`${item.iconClass} mb-4 flex h-14 w-14 items-center justify-center rounded-full shadow-sm`}
            >
              {item.icon}
            </div>

            <div className="w-full space-y-3">
              <h3 className="text-sm font-medium uppercase">{item.label}</h3>
              <p className="animate-fade-in text-3xl font-bold">
                {item.value.toLocaleString("fa-IR")}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InventorySummary;
