// components/SaleCard.tsx
"use client";

import Image from "next/image";

export default function SaleCard({ sale }: { sale: any }) {
  return (
    <div className="border rounded-xl p-4 shadow bg-white">
      <h2 className="text-xl font-bold text-primary mb-2">
        مشتری: {sale.customer_name}
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        تاریخ خرید: {new Date(sale.sale_date).toLocaleString("fa-IR")}
      </p>

      <div className="space-y-3">
        {sale.sale_items.map((item: any) => (
          <div key={item.id} className="flex items-center gap-4 border-t pt-2">
            {item.product?.image && (
              <Image
                src={item.product.image}
                alt={item.product.name}
                width={50}
                height={50}
                className="rounded"
              />
            )}
            <div className="flex-1">
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-gray-600">
                تعداد: {item.quantity} | پرداخت شده: {item.paid ? "✅" : "❌"}
              </p>
              <p className="text-sm text-gray-500">
                قیمت واحد: {item.product.price.toLocaleString("fa-IR")} تومان
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
