import React from "react";
import { Product } from "@/types";

interface InventorySummaryProps {
  products: Product[];
}

const InventorySummary: React.FC<InventorySummaryProps> = ({ products }) => {
  // Calculate summary data
  const totalProducts = products.length;
  const totalItems = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock < 5).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const totalValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  // Define summary items
  const summaryItems = [
    {
      label: "تعداد نوع محصول",
      value: totalProducts,
    },
    {
      label: "کل موجودی",
      value: totalItems,
    },
    {
      label: "محصولات با موجودی کم",
      value: lowStockCount,
    },
    {
      label: "محصولات تمام شده",
      value: outOfStockCount,
    },
    {
      label: "ارزش کل موجودی",
      value: totalValue,
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
      {summaryItems.map((item, index) => (
        <div key={index} className="card rounded-lg p-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-full">
              <div className="mb-1 text-sm text-gray-500">{item.label}</div>
              <div className="text-2xl font-bold text-gray-800">{item.value.toLocaleString("fa-IR")}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InventorySummary;
