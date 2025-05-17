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
    <div className="space-y-4">
      <div className="mb-2 flex items-center justify-between">
        <label className="form-label">محصولات انتخاب شده</label>
        <button
          type="button"
          onClick={addProduct}
          disabled={disabled}
          className="text-primary hover:text-primary-dark text-sm font-medium transition-colors"
        >
          + افزودن محصول
        </button>
      </div>

      {selectedItems.length === 0 ? (
        <div className="bg-accent-2 text-text-light rounded-lg p-4 text-center text-sm">
          محصولی انتخاب نشده است. لطفاً محصول مورد نظر را اضافه کنید.
        </div>
      ) : (
        <div className="border-card-border space-y-4 rounded-lg border p-4">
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
