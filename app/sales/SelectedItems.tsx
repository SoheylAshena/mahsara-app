import React from "react";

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
}

const SelectedItems = ({
  item,
  products,
  remainingQuantities,
  setSelectedItems,
  index,
}: SelectedItemsProps) => {
  return (
    <div className="flex flex-wrap gap-4 p-4 rounded-xl bg-[var(--color-accent-3)] border border-[var(--color-accent-1)]">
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
            {`${product.type} طرح ${product.design} ${product.color}`} -{" "}
            {remainingQuantities.get(product.id)} تا داریم
          </option>
        ))}
      </select>

      <div className="flex items-center gap-4">
        <input
          type="number"
          placeholder="چنتا؟"
          value={item.quantity}
          min={0}
          onChange={(e) =>
            setSelectedItems((prev) =>
              prev.map((p, i) =>
                i === index ? { ...p, quantity: Number(e.target.value) } : p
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
            پولشو داد؟
          </span>
        </label>
      </div>
    </div>
  );
};

export default SelectedItems;
