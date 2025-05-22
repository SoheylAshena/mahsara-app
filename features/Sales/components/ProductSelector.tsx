import { ProductsDataType, SaleItemsDataType } from "@/types";

interface IProductSelector {
  item: SaleItemsDataType;
  products: ProductsDataType[];
  remainingQuantities: Map<string, number>;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const ProductSelector = ({
  item,
  products,
  remainingQuantities,
  disabled,
  onChange,
}: IProductSelector) => {
  return (
    <select
      value={item.product_id}
      onChange={onChange}
      className="min-w-[200px] flex-1 rounded-lg border border-gray-300 bg-white p-3 text-gray-800 shadow-sm transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
      aria-label="انتخاب محصول"
      disabled={disabled}
    >
      <option value="">انتخاب محصول</option>
      {products.map((product) => (
        <option
          key={product.id}
          value={product.id}
          disabled={
            product.id !== item.product_id && (remainingQuantities.get(product.id) ?? 0) <= 0
          }
        >
          {`${product.type} طرح ${product.design} ${product.color}`}
        </option>
      ))}
    </select>
  );
};

export default ProductSelector;
