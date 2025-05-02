import React, { memo } from "react";

interface Product {
  id: string;
  type: string;
  design: string;
  color: string;
  stock: number;
}

interface SelectedItem {
  product_id: string;
  quantity: number;
  paid: boolean;
}

interface SelectedItemsProps {
  item: SelectedItem;
  products: Product[];
  remainingQuantities: Map<string, number>;
  setSelectedItems: React.Dispatch<React.SetStateAction<SelectedItem[]>>;
  index: number;
  disabled?: boolean;
}

const SelectedItems = memo(
  ({
    item,
    products,
    remainingQuantities,
    setSelectedItems,
    index,
    disabled,
  }: SelectedItemsProps) => {
    const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedItems((prev) =>
        prev.map((p, i) =>
          i === index ? { ...p, product_id: e.target.value } : p
        )
      );
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Math.max(0, Number(e.target.value));
      setSelectedItems((prev) =>
        prev.map((p, i) => (i === index ? { ...p, quantity: value } : p))
      );
    };

    const handlePaidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedItems((prev) =>
        prev.map((p, i) => (i === index ? { ...p, paid: e.target.checked } : p))
      );
    };

    const selectedProduct = products.find((p) => p.id === item.product_id);
    const remainingStock = remainingQuantities.get(item.product_id) ?? 0;
    const isOutOfStock = remainingStock <= 0;

    return (
      <div className="flex flex-wrap gap-4 p-4 rounded-xl bg-[var(--color-accent-3)] border border-[var(--color-accent-1)]">
        <select
          value={item.product_id}
          onChange={handleProductChange}
          className="flex-1 min-w-[200px] p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="انتخاب محصول"
          disabled={disabled}
        >
          <option value="">انتخاب محصول</option>
          {products.map((product) => (
            <option
              key={product.id}
              value={product.id}
              disabled={
                product.id !== item.product_id &&
                (remainingQuantities.get(product.id) ?? 0) <= 0
              }
            >
              {`${product.type} طرح ${product.design} ${product.color}`}
              {product.id === item.product_id &&
                ` - ${remainingStock} تا داریم`}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-4">
          <input
            type="number"
            placeholder="چنتا؟"
            value={item.quantity || ""}
            min={0}
            max={selectedProduct ? remainingStock + item.quantity : undefined}
            onChange={handleQuantityChange}
            className="w-24 p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="تعداد"
            disabled={disabled || !item.product_id || isOutOfStock}
          />

          <label
            className="flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            aria-disabled={disabled}
          >
            <input
              type="checkbox"
              checked={item.paid}
              onChange={handlePaidChange}
              className="w-5 h-5 rounded border-2 border-[var(--color-accent-1)] text-[var(--color-primary)] focus:ring-[var(--color-primary)] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={disabled}
            />
            <span className="text-sm font-medium text-[var(--color-text-light)]">
              پولشو داد؟
            </span>
          </label>
        </div>
      </div>
    );
  }
);

SelectedItems.displayName = "SelectedItems";

export default SelectedItems;
