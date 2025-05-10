import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { FaTshirt } from "react-icons/fa";

interface Sale {
  id: string;
  sale_date: string;
  total_amount: number;
  customer_name?: string;
  paid: boolean;
  items?: Array<{
    product_id: string;
    quantity: number;
  }>;
}

interface BestSellingProductsProps {
  products: Product[];
  sales: Sale[];
}

const BestSellingProducts: React.FC<BestSellingProductsProps> = ({
  products,
  sales,
}) => {
  // Calculate product sales
  const calculateProductSales = () => {
    // Create a map to track quantities
    const productQuantities: Record<string, number> = {};

    // Count quantity sold for each product
    sales.forEach((sale) => {
      if (sale.items && Array.isArray(sale.items)) {
        sale.items.forEach((item) => {
          productQuantities[item.product_id] =
            (productQuantities[item.product_id] || 0) + item.quantity;
        });
      }
    });

    // Combine with product data
    const productsWithSales = products.map((product) => ({
      ...product,
      quantitySold: productQuantities[product.id] || 0,
      revenue: (productQuantities[product.id] || 0) * product.price,
    }));

    // Sort by quantity sold
    return productsWithSales
      .sort((a, b) => b.quantitySold - a.quantitySold)
      .slice(0, 5);
  };

  const bestSellingProducts = calculateProductSales();

  if (bestSellingProducts.length === 0) {
    return (
      <div className="py-8 text-center text-[var(--color-text-light)]">
        داده‌ای برای نمایش وجود ندارد
      </div>
    );
  }

  // Find maximum quantity for visualization
  const maxQuantity = Math.max(
    ...bestSellingProducts.map((p) => p.quantitySold)
  );

  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--color-card-border)]">
          <thead>
            <tr className="text-xs text-[var(--color-text-light)]">
              <th className="py-3 px-4 text-right">محصول</th>
              <th className="py-3 px-4 text-right">قیمت</th>
              <th className="py-3 px-4 text-right">تعداد فروش</th>
              <th className="py-3 px-4 text-right">فروش کل</th>
              <th className="py-3 px-4 text-right">توزیع</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-card-border)]">
            {bestSellingProducts.map((product) => (
              <tr key={product.id} className="hover:bg-[var(--color-accent-3)]">
                <td className="py-4 px-4">
                  <div className="flex items-center">
                    <span className="h-8 w-8 bg-[var(--color-accent-1)] rounded-md flex items-center justify-center mr-3 text-[var(--color-primary)]">
                      <FaTshirt size={16} />
                    </span>
                    <div>
                      <div className="font-medium">
                        {product.name || product.type}
                      </div>
                      <div className="text-xs text-[var(--color-text-light)]">
                        {product.design}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {product.price.toLocaleString()} تومان
                </td>
                <td className="py-4 px-4">{product.quantitySold}</td>
                <td className="py-4 px-4">
                  {product.revenue.toLocaleString()} تومان
                </td>
                <td className="py-4 px-4 w-32">
                  <div className="w-full bg-[var(--color-accent-3)] rounded-full h-2.5">
                    <div
                      className="bg-[var(--color-primary)] h-2.5 rounded-full"
                      style={{
                        width: `${(product.quantitySold / maxQuantity) * 100}%`,
                      }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-center">
        <Link
          href="/products"
          className="text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
        >
          مشاهده همه محصولات →
        </Link>
      </div>
    </div>
  );
};

export default BestSellingProducts;
