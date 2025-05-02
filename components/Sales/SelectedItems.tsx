import { useSelectedItemsHandlers } from "@/Hooks/Sales/useSelectedItemsHandler";
import PaidCheckbox from "./PaidCheckBox";
import QuantityInput from "./QuantityInput";
import ProductSelector from "./ProductSelector";
import { Product, SaleItem } from "@/types";

export interface SelectedItemsProps {
  item: SaleItem;
  products: Product[];
  remainingQuantities: Map<string, number>;
  setSelectedItems: React.Dispatch<React.SetStateAction<SaleItem[]>>;
  index: number;
  disabled: boolean;
}

const SelectedItems = ({
  item,
  products,
  remainingQuantities,
  setSelectedItems,
  index,
  disabled,
}: SelectedItemsProps) => {
  const {
    handleProductChange,
    handleQuantityChange,
    handlePaidChange,
    handleRemove,
  } = useSelectedItemsHandlers(setSelectedItems, index);

  const selectedProduct = products.find((p) => p.id === item.product_id);
  const remainingStock = remainingQuantities.get(item.product_id) ?? 0;

  return (
    <div className="flex flex-wrap gap-4 p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-accent-1)] shadow-md relative transition-all duration-300">
      <button
        onClick={handleRemove}
        disabled={disabled}
        className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white flex items-center justify-center shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-2 border-white"
        aria-label="Remove item"
      >
        ×
      </button>
      <ProductSelector
        item={item}
        products={products}
        remainingQuantities={remainingQuantities}
        disabled={disabled}
        onChange={handleProductChange}
      />
      <div className="flex flex-col items-center gap-4">
        <QuantityInput
          item={item}
          selectedProduct={selectedProduct}
          remainingStock={remainingStock}
          disabled={disabled}
          onChange={handleQuantityChange}
        />
        <PaidCheckbox
          checked={item.paid}
          disabled={disabled}
          onChange={handlePaidChange}
        />
      </div>
    </div>
  );
};

SelectedItems.displayName = "SelectedItems";

export default SelectedItems;
