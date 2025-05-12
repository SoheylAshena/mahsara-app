"use client";

import React from "react";
import { Product } from "@/types";
import { useInventoryTable } from "@/features/Inventory/hooks/useInventoryTable";
import InventoryTableHeader from "./InventoryTableHeader";
import InventoryTableRow from "./InventoryTableRow";

interface InventoryTableProps {
  products: Product[];
  onStockUpdate: (productId: string, newStock: number) => Promise<void>;
}

const InventoryTable: React.FC<InventoryTableProps> = ({ products, onStockUpdate }) => {
  const { editingProduct, stockValue, setStockValue, handleStartEdit, handleSaveStock, handleCancelEdit } =
    useInventoryTable({ onStockUpdate });

  if (products.length === 0) {
    return <div className="card p-8 text-center text-[var(--color-text-light)]">محصولی یافت نشد</div>;
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <InventoryTableHeader />
          <tbody className="divide-y divide-[var(--color-card-border)]">
            {products.map((product) => (
              <InventoryTableRow
                key={product.id}
                product={product}
                editingProduct={editingProduct}
                stockValue={stockValue}
                setStockValue={setStockValue}
                onStartEdit={handleStartEdit}
                onSaveStock={handleSaveStock}
                onCancelEdit={handleCancelEdit}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
