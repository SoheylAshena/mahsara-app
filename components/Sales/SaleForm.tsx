"use client";

import useSaleForm from "../../Hooks/Sales/useSaleForm";
import SelectedItems from "./SelectedItems";
import ErrorMessage from "./ErrorMessage";
import CustomerInput from "./CustomerInput";
import FormButtons from "./FormButtons";
import { Product } from "@/types";

const SaleForm = ({ products }: { products: Product[] }) => {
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
        <ErrorMessage message={error?.message || ""} />

        <CustomerInput
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          disabled={isSubmitting}
        />

        <div className="space-y-4">
          {selectedItems.map((item, index) => (
            <SelectedItems
              key={index}
              item={item}
              products={products}
              setSelectedItems={setSelectedItems}
              remainingQuantities={remainingQuantities}
              index={index}
              disabled={isSubmitting}
            />
          ))}
        </div>

        <FormButtons
          onAddProduct={addProduct}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          selectedItems={selectedItems}
        />
      </div>
    </div>
  );
};

export default SaleForm;
