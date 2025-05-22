import React from "react";

import SelectedItems from "./SelectedItems";
import { ProductsDataType, SaleItemsDataType } from "@/types";

interface SelectedItemsSectionProps {
  selectedItems: SaleItemsDataType[];
  products: ProductsDataType[];
  setSelectedItems: React.Dispatch<React.SetStateAction<SaleItemsDataType[]>>;
  remainingQuantities: Map<string, number>;
  addProduct: () => void;
  disabled: boolean;
  isSubmitting: boolean;
}

const SelectedItemsSection: React.FC<SelectedItemsSectionProps> = ({
  selectedItems,
  products,
  setSelectedItems,
  remainingQuantities,
  addProduct,
  disabled,
}) => {
  return (
    <div className="space-y-5">
      <div className="mb-3 flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-700">محصولات انتخاب شده</label>
        <button
          type="button"
          onClick={addProduct}
          disabled={disabled}
          className="flex items-center text-sm font-medium text-blue-600 transition-colors duration-200 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="mr-1 text-lg">+</span>افزودن محصول
        </button>
      </div>

      {selectedItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-500 transition-all duration-300">
          محصولی انتخاب نشده است. لطفاً محصول مورد نظر را اضافه کنید.
        </div>
      ) : (
        <div className="space-y-5 rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-inner transition-all duration-300">
          {selectedItems.map((item, index) => (
            <SelectedItems
              key={index}
              item={item}
              products={products}
              setSelectedItems={setSelectedItems}
              remainingQuantities={remainingQuantities}
              index={index}
              disabled={disabled}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectedItemsSection;
