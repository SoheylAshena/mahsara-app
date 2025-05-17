"use client";

import { ProductsDataType } from "@/types";
import InventoryTableHeader from "./InventoryTableHeader";
import InventoryTableRow from "./InventoryTableRow";
import ProductEditModal from "./ProductEditModal";
import StockBadge from "./StockBadge";
import { useState } from "react";

interface InventoryTableProps {
  products: ProductsDataType[];
}

const InventoryTable: React.FC<InventoryTableProps> = ({ products }) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  const product = products.find((p) => p.id === editingId);

  if (products.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center shadow-md transition-all duration-300 hover:shadow-lg">
        <p className="text-text-light text-lg font-medium">محصولی یافت نشد</p>
      </div>
    );
  }

  return (
    <div className="bg-surface overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
      <div className="hidden w-full overflow-x-auto md:block">
        <table className="w-full min-w-full border-collapse text-right text-sm">
          <InventoryTableHeader />
          <tbody className="divide-card-border divide-y">
            {products.map((product) => (
              <InventoryTableRow
                key={product.id}
                product={product}
                openModal={() => setEditingId(product.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile view cards */}
      <div className="divide-card-border divide-y md:hidden">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col space-y-2 p-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium">{product.name || product.type}</span>
              <button
                className="bg-primary hover:bg-primary/90 flex items-center justify-center rounded-md p-2 text-white shadow-sm transition-colors duration-150"
                onClick={() => setEditingId(product.id)}
                title="ویرایش"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex flex-col">
                <span className="text-text-light text-xs font-medium">طرح</span>
                <span>{product.design}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-text-light text-xs font-medium">رنگ</span>
                <span>{product.color || "-"}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-text-light text-xs font-medium">قیمت (تومان)</span>
                <span>{product.price.toLocaleString("fa-IR")}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-text-light text-xs font-medium">موجودی</span>
                <span>{product.stock.toLocaleString("fa-IR")}</span>
              </div>
              <div className="col-span-2">
                <span className="text-text-light text-xs font-medium">وضعیت</span>
                <div className="mt-1">
                  <StockBadge stock={product.stock} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingId && <ProductEditModal product={product} closModal={() => setEditingId(null)} />}
    </div>
  );
};

export default InventoryTable;
