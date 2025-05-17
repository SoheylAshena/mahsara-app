import React from "react";
import { FaEdit } from "react-icons/fa";
import { ProductsDataType } from "@/types";
import StockBadge from "./StockBadge";

interface InventoryTableRowProps {
  product: ProductsDataType;
  openModal: () => void;
}

const InventoryTableRow: React.FC<InventoryTableRowProps> = ({ product, openModal }) => {
  return (
    <tr className="group hover:bg-accent-3/50 transition-colors duration-200">
      <td className="text-primary px-4 py-4 font-medium">{product.name || product.type}</td>
      <td className="px-4 py-4">{product.design}</td>
      <td className="px-4 py-4">{product.color || "-"}</td>
      <td className="px-4 py-4 font-medium">{product.price.toLocaleString("fa-IR")}</td>
      <td className="px-4 py-4">{product.stock.toLocaleString("fa-IR")}</td>
      <td className="px-4 py-4">
        <StockBadge stock={product.stock} />
      </td>
      <td className="px-4 py-4">
        <button
          className="bg-primary hover:bg-primary/90 flex items-center justify-center rounded-md p-2 text-white shadow-sm transition-all duration-150 hover:shadow-md active:scale-95 active:transform"
          onClick={openModal}
          title="ویرایش"
        >
          <FaEdit size={14} />
        </button>
      </td>
    </tr>
  );
};

export default InventoryTableRow;
