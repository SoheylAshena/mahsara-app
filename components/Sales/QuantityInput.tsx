import { Product, SaleItem } from "@/types";

interface IQuantityInput {
  item: SaleItem;
  selectedProduct: Product | undefined;
  remainingStock: number;
  isOutOfStock: boolean;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const QuantityInput = ({
  item,
  selectedProduct,
  remainingStock,
  isOutOfStock,
  disabled,
  onChange,
}: IQuantityInput) => (
  <input
    type="number"
    placeholder="چنتا؟"
    value={item.quantity || ""}
    min={0}
    max={selectedProduct ? remainingStock + item.quantity : 0}
    onChange={onChange}
    className="w-24 p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
    aria-label="تعداد"
    disabled={disabled || !item.product_id || isOutOfStock}
  />
);

export default QuantityInput;
