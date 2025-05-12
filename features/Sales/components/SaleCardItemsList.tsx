import React from "react";
import Image from "next/image";

interface ProductDetails {
  image?: string;
  name?: string;
  type: string;
  design: string;
  color?: string;
  price: number;
}

interface SaleItem {
  id: string;
  product: ProductDetails;
  quantity: number;
  paid: boolean;
}

interface SaleCardItemsListProps {
  items: SaleItem[];
}

const SaleCardItemsList: React.FC<SaleCardItemsListProps> = ({ items }) => {
  return (
    <div className="pt-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-accent-1 border-b">
            <th className="text-secondary-dark pb-2 text-right font-medium">محصول</th>
            <th className="text-secondary-dark pb-2 text-center font-medium">تعداد</th>
            <th className="text-secondary-dark pb-2 text-center font-medium">قیمت واحد</th>
            <th className="text-secondary-dark pb-2 text-left font-medium">جمع</th>
          </tr>
        </thead>
        <tbody className="divide-accent-1 divide-y">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-accent-3">
              <td className="flex items-center gap-2 py-3">
                {item.product?.image && (
                  <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded">
                    <Image
                      src={item.product.image}
                      alt={item.product.name || "Product Image"}
                      fill
                      sizes="32,32"
                      className="object-cover"
                    />
                  </div>
                )}
                <span>{`${item.product.type} طرح ${item.product.design} ${item.product.color || ""}`}</span>
              </td>
              <td className="py-3 text-center">{item.quantity.toLocaleString("fa-IR")}</td>
              <td className="py-3 text-center">{item.product.price.toLocaleString("fa-IR")}</td>
              <td className="py-3 text-left">{(item.product.price * item.quantity).toLocaleString("fa-IR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SaleCardItemsList;
