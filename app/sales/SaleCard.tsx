/* eslint-disable @typescript-eslint/no-explicit-any */
// components/SaleCard.tsx
"use client";

import Image from "next/image";

export default function SaleCard({ sale }: { sale: any }) {
  return (
    <div className="bg-surface rounded-2xl p-6 shadow-lg transition-all duration-300  border border-accent-1">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-secondary-dark">
          {sale.customer_name}
        </h2>
        <span className="text-sm text-text-light bg-accent-3 px-3 py-1 rounded-full">
          {new Date(sale.sale_date).toLocaleString("fa-IR")}
        </span>
      </div>

      <div className="space-y-4">
        {sale.sale_items.map((item: any) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-t border-accent-1 pt-4 first:border-t-0 first:pt-0"
          >
            {item.product?.image && (
              <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-sm">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="150,150"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1 space-y-1">
              <p className="font-medium text-text">{`${item.product.type} طرح ${item.product.design} ${item.product.color}`}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm bg-accent-2 text-secondary-dark px-2 py-0.5 rounded-full">
                  {item.quantity.toLocaleString("fa-IR")} دونه
                </span>
                <span
                  className={`text-sm px-2 py-0.5 rounded-full ${
                    item.paid
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.paid ? "پولشو داد" : "پولشو نداد"}
                </span>
              </div>
              <p className="text-sm font-medium text-primary-dark">
                دونه ای {item.product.price.toLocaleString("fa-IR")} تومان
              </p>
              <p className="text-sm font-medium text-primary-dark">
                کلا شد{" "}
                {(item.product.price * item.quantity).toLocaleString("fa-IR")}{" "}
                تومان
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
