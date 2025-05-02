/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import useSaleForm from "./hooks/useSaleForm";
import SelectedItems from "./SelectedItems";

export default function SaleForm({ products }: { products: any[] }) {
  const {
    customerName,
    setCustomerName,
    selectedItems,
    setSelectedItems,
    remainingQuantities,
    addProduct,
    handleSubmit,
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
        <input
          type="text"
          placeholder="به کی؟"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-accent-1)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none placeholder:text-[var(--color-text-light)]"
        />

        <div className="space-y-4">
          {selectedItems.map((item, index) => (
            <SelectedItems
              key={item.product_id}
              item={item}
              products={products}
              setSelectedItems={setSelectedItems}
              remainingQuantities={remainingQuantities}
              index={index}
            />
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <button
            onClick={addProduct}
            className="px-6 py-2.5 rounded-xl w-full bg-secondary-light text-white font-medium ] transition-colors duration-200"
          >
            بازم هست؟
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 w-full rounded-xl bg-primary text-white font-medium  transition-colors duration-200"
          >
            تامام؟
          </button>
        </div>
      </div>
    </div>
  );
}
