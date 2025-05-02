/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import useSaleForm from "./hooks/useSaleForm";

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
          افزودن فروش جدید
        </h2>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="نام مشتری"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-accent-1)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none placeholder:text-[var(--color-text-light)]"
        />

        <div className="space-y-4">
          {selectedItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-wrap gap-4 p-4 rounded-xl bg-[var(--color-accent-3)] border border-[var(--color-accent-1)]"
            >
              <select
                value={item.product_id}
                onChange={(e) =>
                  setSelectedItems((prev) =>
                    prev.map((p, i) =>
                      i === index ? { ...p, product_id: e.target.value } : p
                    )
                  )
                }
                className="flex-1 min-w-[200px] p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none"
              >
                <option value="">انتخاب محصول</option>
                {products.map((product) => (
                  <option
                    key={product.id}
                    value={product.id}
                    disabled={(remainingQuantities.get(product.id) ?? 0) <= 0}
                  >
                    {product.name} - {remainingQuantities.get(product.id)} موجود
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-4">
                <input
                  type="number"
                  placeholder="تعداد"
                  value={item.quantity}
                  min={1}
                  max={
                    item.product_id
                      ? remainingQuantities.get(item.product_id)
                      : 1
                  }
                  onChange={(e) =>
                    setSelectedItems((prev) =>
                      prev.map((p, i) =>
                        i === index
                          ? { ...p, quantity: Number(e.target.value) }
                          : p
                      )
                    )
                  }
                  className="w-24 p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none"
                />

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.paid}
                    onChange={(e) =>
                      setSelectedItems((prev) =>
                        prev.map((p, i) =>
                          i === index ? { ...p, paid: e.target.checked } : p
                        )
                      )
                    }
                    className="w-5 h-5 rounded border-2 border-[var(--color-accent-1)] text-[var(--color-primary)] focus:ring-[var(--color-primary)] transition-colors duration-200"
                  />
                  <span className="text-sm font-medium text-[var(--color-text-light)]">
                    پرداخت شده
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <button
            onClick={addProduct}
            className="px-6 py-2.5 rounded-xl bg-[var(--color-secondary-light)] text-white font-medium hover:bg-[var(--color-secondary)] transition-colors duration-200"
          >
            + افزودن محصول
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-dark)] transition-colors duration-200"
          >
            ثبت فروش
          </button>
        </div>
      </div>
    </div>
  );
}
