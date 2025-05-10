import React from "react";
import { FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import { Product } from "@/types";
import StockBadge from "./StockBadge";

interface InventoryTableRowProps {
  product: Product;
  editingProduct: string | null;
  stockValue: number;
  setStockValue: (value: number) => void;
  onStartEdit: (product: Product) => void;
  onSaveStock: (productId: string) => void;
  onCancelEdit: () => void;
}

const InventoryTableRow: React.FC<InventoryTableRowProps> = ({
  product,
  editingProduct,
  stockValue,
  setStockValue,
  onStartEdit,
  onSaveStock,
  onCancelEdit,
}) => {
  return (
    <tr className="hover:bg-[var(--color-accent-3)]">
      <td className="px-4 py-4 font-medium">{product.name || product.type}</td>
      <td className="px-4 py-4">{product.design}</td>
      <td className="px-4 py-4">{product.color || "-"}</td>
      <td className="px-4 py-4">{product.price.toLocaleString("fa-IR")}</td>
      <td className="px-4 py-4">
        {editingProduct === product.id ? (
          <input
            type="number"
            className="form-input w-24"
            value={stockValue}
            min="0"
            onChange={(e) => setStockValue(parseInt(e.target.value) || 0)}
          />
        ) : (
          product.stock.toLocaleString("fa-IR")
        )}
      </td>
      <td className="px-4 py-4">
        <StockBadge stock={product.stock} />
      </td>
      <td className="px-4 py-4">
        {editingProduct === product.id ? (
          <div className="flex space-x-2 space-x-reverse">
            <button
              className="flex items-center rounded-md bg-[var(--color-success)] p-2 text-white"
              onClick={() => onSaveStock(product.id)}
              title="ذخیره"
            >
              <FaCheck size={14} />
            </button>
            <button
              className="flex items-center rounded-md bg-[var(--color-error)] p-2 text-white"
              onClick={onCancelEdit}
              title="لغو"
            >
              <FaTimes size={14} />
            </button>
          </div>
        ) : (
          <div className="flex space-x-2 space-x-reverse">
            <button
              className="flex items-center rounded-md bg-[var(--color-primary)] p-2 text-white"
              onClick={() => onStartEdit(product)}
              title="ویرایش"
            >
              <FaEdit size={14} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default InventoryTableRow;
