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
    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-blue-200 hover:shadow-lg">
      {/* Colored accent bar */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500"></div>

      {/* Header with product title and remove button */}
      <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-4 py-3">
        <h4 className="text-sm font-medium text-gray-700">
          {selectedProduct
            ? `${selectedProduct.type} ${selectedProduct.design} ${selectedProduct.color}`
            : "محصول جدید"}
        </h4>
        <button
          onClick={handleRemove}
          disabled={disabled}
          className="flex items-center gap-1 text-sm font-medium text-gray-500 transition-colors duration-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="حذف محصول"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18"></path>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
          حذف
        </button>
      </div>

      {/* Product content with responsive grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Product selector */}
          <div className="space-y-2 md:col-span-6">
            <label className="block text-xs font-medium text-gray-500">محصول</label>
            <ProductSelector
              item={item}
              products={products}
              remainingQuantities={remainingQuantities}
              disabled={disabled}
              onChange={handleProductChange}
            />
          </div>

          {/* Quantity input */}
          <div className="space-y-2 md:col-span-3">
            <QuantityInput
              item={item}
              selectedProduct={selectedProduct}
              remainingStock={remainingStock}
              disabled={disabled}
              onChange={handleQuantityChange}
            />
          </div>

          {/* Paid status checkbox */}
          <div className="flex items-end space-y-2 md:col-span-3">
            <PaidCheckbox checked={item.paid} disabled={disabled} onChange={handlePaidChange} />
          </div>
        </div>

        {/* Price summary if a product is selected and has quantity */}
        {selectedProduct && item.quantity > 0 && (
          <div className="mt-4 border-t border-gray-100 pt-3">
            <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
              <span className="text-xs text-gray-500">
                قیمت واحد: {selectedProduct.price.toLocaleString()} تومان
              </span>
              <span className="ml-auto rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                مجموع: {(item.quantity * selectedProduct.price).toLocaleString()} تومان
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

SelectedItems.displayName = "SelectedItems";

export default SelectedItems;
