import { ProductsDataType, SaleItemsDataType } from "@/types";

interface IQuantityInput {
  item: SaleItemsDataType;
  selectedProduct: ProductsDataType | undefined;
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
  <div className="flex w-full items-center gap-3">
    <input
      type="number"
      placeholder="چنتا؟"
      value={item.quantity || ""}
      min={0}
      max={selectedProduct ? remainingStock + item.quantity : 0}
      onChange={onChange}
      className="w-24 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] p-2 text-[var(--color-text)] transition-all duration-200 outline-none placeholder:text-[var(--color-text-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
      aria-label="تعداد"
      disabled={disabled || !item.product_id}
    />
    {remainingStock !== 0 && (
      <p className="text-sm text-[var(--color-text-light)]">{remainingStock} تا دیگه هست</p>
    )}
  </div>
);

export default QuantityInput;
