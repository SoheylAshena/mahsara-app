import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { FaTshirt } from "react-icons/fa";

interface TopProductsProps {
  products: Array<Product & { totalSaleAmount: number }>;
}

const TopProducts: React.FC<TopProductsProps> = ({ products }) => {
  if (!products.length) {
    return <div className="text-text-light py-8 text-center">هیچ محصولی یافت نشد</div>;
  }

  return (
    <div className="overflow-hidden">
      <ul className="divide-card-border divide-y">
        {products.map((product) => (
          <li key={product.id} className="py-4">
            <Link href={`/products/${product.id}`} className="flex items-center space-x-4 space-x-reverse">
              {/* Product Image */}
              <div className="bg-accent-1 text-primary flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-md">
                <FaTshirt size={18} />
              </div>

              {/* Product Info */}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{product.name || `${product.type} ${product.design}`}</p>
                <p className="text-text-light truncate text-sm">
                  {product.color ? `${product.color} - ` : ""}
                  موجودی: {product.stock}
                </p>
              </div>

              {/* Price */}
              <div className="flex flex-col items-end text-right">
                <p className="font-medium">{product.price.toLocaleString("fa-IR")} تومان</p>
                <p className="text-text-light text-sm">تعداد فروش: {product.totalSaleAmount.toLocaleString("fa-IR")}</p>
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
  );
};

export default TopProducts;
