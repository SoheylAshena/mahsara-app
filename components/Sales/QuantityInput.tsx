import { Product, SaleItem } from "@/types";

interface IQuantityInput {
  item: SaleItem;
  selectedProduct: Product | undefined;
  remainingStock: number;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const QuantityInput = ({
  item,
  selectedProduct,
  remainingStock,
  disabled,
  onChange,
}: IQuantityInput) => (
  <div className="w-full flex items-center gap-3">
    <input
      type="number"
      placeholder="چنتا؟"
      value={item.quantity || ""}
      min={0}
      max={selectedProduct ? remainingStock + item.quantity : 0}
      onChange={onChange}
      className="w-24 p-2 rounded-lg border border-[var(--color-accent-1)] 
        bg-[var(--color-surface)] text-[var(--color-text)]
        focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]
        transition-all duration-200 outline-none
        disabled:opacity-50 disabled:cursor-not-allowed
        placeholder:text-[var(--color-text-light)]"
      aria-label="تعداد"
      disabled={disabled || !item.product_id}
    />
    {remainingStock !== 0 && (
      <p className="text-sm text-[var(--color-text-light)]">
        {remainingStock} تا دیگه هست
      </p>
    )}
  </div>
);

export default QuantityInput;
