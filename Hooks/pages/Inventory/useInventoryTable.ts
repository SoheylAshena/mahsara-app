import { useState } from "react";
import { Product } from "@/types";

interface UseInventoryTableProps {
  onStockUpdate: (productId: string, newStock: number) => Promise<void>;
}

export const useInventoryTable = ({ onStockUpdate }: UseInventoryTableProps) => {
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [stockValue, setStockValue] = useState<number>(0);

  const handleStartEdit = (product: Product) => {
    setEditingProduct(product.id);
    setStockValue(product.stock);
  };

  const handleSaveStock = async (productId: string) => {
    await onStockUpdate(productId, stockValue);
    setEditingProduct(null);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const renderStockBadge = (stock: number) => {
    if (stock === 0) {
      return {
        className: "inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800",
        icon: "times",
        text: "تمام شده",
      };
    } else if (stock < 5) {
      return {
        className:
          "inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800",
        icon: "exclamation",
        text: "موجودی کم",
      };
    } else {
      return {
        className:
          "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800",
        icon: "check",
        text: "موجودی کافی",
      };
    }
  };

  return {
    editingProduct,
    stockValue,
    setStockValue,
    handleStartEdit,
    handleSaveStock,
    handleCancelEdit,
    renderStockBadge,
  };
};
