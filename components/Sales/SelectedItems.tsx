import { useSelectedItemsHandlers } from "@/Hooks/Sales/useSelectedItemsHandler";
import { SelectedItemsProps } from "@/types";
import PaidCheckbox from "./PaidCheckBox";
import QuantityInput from "./QuantityInput";
import ProductSelector from "./ProductSelector";

const SelectedItems = ({
  item,
  products,
  remainingQuantities,
  setSelectedItems,
  index,
  disabled,
}: SelectedItemsProps) => {
  const { handleProductChange, handleQuantityChange, handlePaidChange } =
    useSelectedItemsHandlers(setSelectedItems, index);

  const selectedProduct = products.find((p) => p.id === item.product_id);
  const remainingStock = remainingQuantities.get(item.product_id) ?? 0;
  const isOutOfStock = remainingStock <= 0;

  return (
    <div className="flex flex-wrap gap-4 p-4 rounded-xl bg-[var(--color-accent-3)] border border-[var(--color-accent-1)]">
      <ProductSelector
        item={item}
        products={products}
        remainingQuantities={remainingQuantities}
        disabled={disabled}
        onChange={handleProductChange}
      />
      <div className="flex items-center gap-4">
        <QuantityInput
          item={item}
          selectedProduct={selectedProduct}
          remainingStock={remainingStock}
          isOutOfStock={isOutOfStock}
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
