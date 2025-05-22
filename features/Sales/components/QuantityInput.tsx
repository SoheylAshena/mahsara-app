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
      placeholder="تعداد"
      value={item.quantity || ""}
      min={0}
      max={selectedProduct ? remainingStock + item.quantity : 0}
      onChange={onChange}
      className="w-24 rounded-lg border border-gray-300 bg-white p-3 text-gray-800 shadow-sm transition-all duration-200 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
      aria-label="تعداد"
      disabled={disabled || !item.product_id}
    />
    {remainingStock !== 0 && (
      <p className="text-sm font-medium text-gray-500">{remainingStock} عدد موجود</p>
    )}
  </div>
);

export default QuantityInput;
