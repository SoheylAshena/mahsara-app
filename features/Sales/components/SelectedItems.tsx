import { useSelectedItemsHandlers } from "@/features/Sales/hooks/useSelectedItemsHandler";
import PaidCheckbox from "./PaidCheckBox";
import QuantityInput from "./QuantityInput";
import ProductSelector from "./ProductSelector";
import { ProductsDataType, SaleItemsDataType } from "@/types";

export interface SelectedItemsProps {
  item: SaleItemsDataType;
  products: ProductsDataType[];
  remainingQuantities: Map<string, number>;
  setSelectedItems: React.Dispatch<React.SetStateAction<SaleItemsDataType[]>>;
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
  const { handleProductChange, handleQuantityChange, handlePaidChange, handleRemove } =
    useSelectedItemsHandlers(setSelectedItems, index);

  const selectedProduct = products.find((p) => p.id === item.product_id);
  const remainingStock = remainingQuantities.get(item.product_id) ?? 0;

  return (
    <div className="relative flex flex-wrap gap-4 rounded-2xl border border-[var(--color-accent-1)] bg-[var(--color-surface)] p-4 shadow-md transition-all duration-300">
      <button
        onClick={handleRemove}
        disabled={disabled}
        className="absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[var(--color-primary)] text-white shadow-lg transition-colors hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-50"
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
        <PaidCheckbox checked={item.paid} disabled={disabled} onChange={handlePaidChange} />
      </div>
    </div>
  );
};

SelectedItems.displayName = "SelectedItems";

export default SelectedItems;
