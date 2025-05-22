"use client";

import useSaleForm from "@/features/Sales/hooks/useSaleForm";

import CustomerDetailsInput from "./CustomerDetailsInput";
import SelectedItemsSection from "./SelectedItemsSection";
import SaleFormHeader from "./SaleFormHeader";
import SaleFormActions from "./SaleFormActions";

import { ProductsDataType } from "@/types";
import ErrorMessage from "./ErrorMessage";

interface SaleFormProps {
  products: ProductsDataType[];
}

const SaleForm: React.FC<SaleFormProps> = ({ products }) => {
  const hook = useSaleForm(products);

  if (!hook.showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-all duration-300">
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-100 bg-white p-8 shadow-2xl transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <SaleFormHeader onClose={hook.closeModal} />

        <div className="space-y-8">
          {/* Display error message */}
          <ErrorMessage message={hook.error?.message} />

          <CustomerDetailsInput
            customerName={hook.customerName}
            setCustomerName={hook.setCustomerName}
            disabled={hook.isSubmitting}
          />
          <SelectedItemsSection
            selectedItems={hook.selectedItems}
            products={products}
            setSelectedItems={hook.setSelectedItems}
            remainingQuantities={hook.remainingQuantities}
            addProduct={hook.addProduct}
            disabled={hook.isSubmitting}
            isSubmitting={hook.isSubmitting}
          />
          <SaleFormActions
            onClose={hook.closeModal}
            onSubmitForm={hook.handleSubmit}
            isSubmitting={hook.isSubmitting}
          />
        </div>
      </div>
    </div>
  );
};

export default SaleForm;
