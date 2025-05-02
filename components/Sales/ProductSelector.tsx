import { Product, SaleItem } from "@/types";

interface IProductSelector {
  item: SaleItem;
  products: Product[];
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
  const selectedProduct = products.find((p) => p.id === item.product_id);

  return (
    <select
      value={item.product_id}
      onChange={onChange}
      className="flex-1 min-w-[200px] p-2 rounded-lg border border-[var(--color-accent-1)] bg-[var(--color-surface)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="انتخاب محصول"
      disabled={disabled}
    >
      <option value="">انتخاب محصول</option>
      {products.map((product) => (
        <option
          key={product.id}
          value={product.id}
          disabled={
            product.id !== item.product_id &&
            (remainingQuantities.get(product.id) ?? 0) <= 0
          }
        >
          {`${product.type} طرح ${product.design} ${product.color}`}
          {product.id === item.product_id &&
            ` - ${selectedProduct?.stock} تا داریم`}
        </option>
      ))}
    </select>
  );
};

export default ProductSelector;
