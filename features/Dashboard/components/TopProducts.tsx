import React from "react";
import Link from "next/link";
import { ProductsDataType, SaleItemsDataType } from "@/types";

interface TopProductsProps {
  products: ProductsDataType;
  saleItems: SaleItemsDataType;
}

const TopProducts: React.FC<TopProductsProps> = ({ products, saleItems }) => {
  if (!products.length) {
    return <div className="text-text-light py-8 text-center">هیچ محصولی یافت نشد</div>;
  }

  // Calculate sold items count for each product
  const getProductSoldCount = (productId: string) => {
    return saleItems
      .filter((item) => item.product_id.id === productId)
      .reduce((sum, item) => sum + (item.quantity || 0), 0);
  };

  const topProducts = products.sort((a, b) => getProductSoldCount(b.id) - getProductSoldCount(a.id)).slice(0, 5);

  return (
    <div className="card">
      <h2 className="mb-4 text-xl font-semibold">محصولات پرفروش</h2>
      <div className="overflow-hidden">
        <ul className="divide-card-border divide-y">
          {topProducts.map((product) => (
            <li key={product.id} className="py-4">
              <Link href={`/products/${product.id}`} className="flex items-center space-x-4 space-x-reverse">
                {/* Product Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{product.name || `${product.type} ${product.design}`}</p>
                  <p className="text-text-light truncate text-sm">
                    {product.color ? `${product.color} - ` : ""}
                    موجودی: {product.stock.toLocaleString("fa-IR")}
                  </p>
                </div>

                {/* Price */}
                <div className="flex flex-col items-end text-right">
                  <p className="font-medium">{product.price.toLocaleString("fa-IR")} تومان</p>
                  <p className="text-text-light text-sm">
                    تعداد فروش: {getProductSoldCount(product.id).toLocaleString("fa-IR")}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-center">
          <Link href="/products" className="text-primary hover:text-primary-dark text-sm font-medium">
            مشاهده همه محصولات →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
