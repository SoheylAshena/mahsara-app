import { FaPlus } from "react-icons/fa";

interface InventoryHeaderProps {
  onAddProduct: () => void;
}

export default function InventoryHeader({ onAddProduct }: InventoryHeaderProps) {
  return (
    <div className="mt-20 mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <h1 className="text-2xl font-bold">مدیریت موجودی</h1>
      <button
        className="bg-primary flex cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-white"
        onClick={onAddProduct}
      >
        <FaPlus size={14} />
        <span>افزودن محصول جدید</span>
      </button>
    </div>
  );
}
