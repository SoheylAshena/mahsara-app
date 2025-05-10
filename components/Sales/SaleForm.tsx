"use client";

import useSaleForm from "../../Hooks/pages/Sales/useSaleForm";
import SelectedItems from "./SelectedItems";
import ErrorMessage from "./ErrorMessage";
import CustomerInput from "./CustomerInput";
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
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary h-8 w-1 rounded-full" />
          <h2 className="text-secondary-dark text-xl font-bold">ثبت فروش جدید</h2>
        </div>
      </div>

      <ErrorMessage message={error?.message || ""} />

      <div className="bg-accent-3 mb-6 rounded-lg p-4">
        <p className="text-secondary-dark text-sm">
          در این بخش می‌توانید فروش جدید را با انتخاب محصولات و مشخصات مشتری ثبت کنید.
        </p>
      </div>

      <div className="space-y-6">
        <div className="border-card-border border-b pb-6">
          <label className="form-label">مشخصات مشتری</label>
          <CustomerInput
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-4">
          <div className="mb-2 flex items-center justify-between">
            <label className="form-label">محصولات انتخاب شده</label>
            <button
              type="button"
              onClick={addProduct}
              disabled={isSubmitting}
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
                  disabled={isSubmitting}
                />
              ))}
            </div>
          )}
        </div>

        <div className="border-card-border border-t pt-6">
          <button onClick={handleSubmit} disabled={isSubmitting || selectedItems.length === 0} className="btn-primary">
            {isSubmitting ? "در حال ثبت..." : "ثبت فروش"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaleForm;
