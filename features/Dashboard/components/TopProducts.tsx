import React from "react";
import Link from "next/link";
import { ProductsDataType, SaleItemsDataType } from "@/types";

interface TopProductsProps {
  products: ProductsDataType[];
  saleItems: SaleItemsDataType[];
}

const TopProducts: React.FC<TopProductsProps> = ({ products, saleItems }) => {
  if (!products.length) {
    return <div className="py-8 text-center text-gray-500">هیچ محصولی یافت نشد</div>;
  }

  // Calculate sold items count for each product
  const getProductSoldCount = (productId: string) => {
    return saleItems
      .filter((item) => item.product_id.id === productId)
      .reduce((sum, item) => sum + (item.quantity || 0), 0);
  };

  const topProducts = products
    .sort((a, b) => getProductSoldCount(b.id) - getProductSoldCount(a.id))
    .slice(0, 5);

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-semibold text-gray-800">محصولات پرفروش</h2>
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {topProducts.map((product) => (
            <li key={product.id} className="py-4 transition-colors duration-200 hover:bg-gray-50">
              <Link
                href={`/products/${product.id}`}
                className="flex items-center justify-between px-2"
              >
                ``
                {/* Product Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-gray-900">
                    {product.name || `${product.type} ${product.design}`}
                  </p>
                  <p className="truncate text-sm text-gray-500">
                    {product.color ? `${product.color} - ` : ""}
                    موجودی: {product.stock.toLocaleString("fa-IR")}
                  </p>
                </div>
                {/* Price */}
                <div className="flex flex-col items-end text-right">
                  <p className="font-medium text-gray-900">
                    {product.price.toLocaleString("fa-IR")} تومان
                  </p>
                  <p className="text-sm text-gray-500">
                    تعداد فروش: {getProductSoldCount(product.id).toLocaleString("fa-IR")}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-center">
          <Link
            href="/products"
            className="text-sm font-medium text-blue-600 transition-colors duration-200 hover:text-blue-700"
          >
            مشاهده همه محصولات →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
