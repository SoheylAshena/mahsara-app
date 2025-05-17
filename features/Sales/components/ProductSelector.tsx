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
      className="min-w-[200px] flex-1 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] p-2 transition-colors duration-200 outline-none focus:border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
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
