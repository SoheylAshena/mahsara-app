"use client";

import { memo } from "react";
import useSaleForm from "./hooks/useSaleForm";
import SelectedItems from "./SelectedItems";

interface Product {
  id: string;
  type: string;
  design: string;
  color: string;
  stock: number;
  name: string;
  price: number;
  image?: string;
}

const SaleForm = memo(({ products }: { products: Product[] }) => {
  const {
    customerName,
    setCustomerName,
    selectedItems,
    setSelectedItems,
    remainingQuantities,
    addProduct,
    handleSubmit,
    isSubmitting,
    error,
  } = useSaleForm(products);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="h-8 w-1 bg-[var(--color-primary)] rounded-full" />
        <h2 className="text-2xl font-bold text-[var(--color-secondary-dark)]">
          میخوای بفروشی؟
        </h2>
      </div>

      <div className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700">
            {error.message}
          </div>
        )}

        <input
          type="text"
          placeholder="به کی؟"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-accent-1)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none placeholder:text-[var(--color-text-light)]"
          disabled={isSubmitting}
        />

        <div className="space-y-4">
          {selectedItems.map((item, index) => (
            <SelectedItems
              key={item.product_id || index}
              item={item}
              products={products}
              setSelectedItems={setSelectedItems}
              remainingQuantities={remainingQuantities}
              index={index}
              disabled={isSubmitting}
            />
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <button
            onClick={addProduct}
            className="px-6 py-2.5 rounded-xl w-full bg-secondary-light text-white font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-light/90"
            disabled={isSubmitting}
          >
            بازم هست؟
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 w-full rounded-xl bg-primary text-white font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90"
            disabled={isSubmitting}
          >
            {isSubmitting ? "صبر کن..." : "تامام؟"}
          </button>
        </div>
      </div>
    </div>
  );
});

SaleForm.displayName = "SaleForm";

export default SaleForm;
