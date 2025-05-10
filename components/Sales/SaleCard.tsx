/* eslint-disable @typescript-eslint/no-explicit-any */
// components/SaleCard.tsx
"use client";

import Image from "next/image";

export default function SaleCard({ sale }: { sale: any }) {
  // Calculate total sale amount
  const totalAmount = sale.sale_items.reduce((sum: number, item: any) => sum + item.product.price * item.quantity, 0);

  // Calculate paid and unpaid amounts
  const paidItems = sale.sale_items.filter((item: any) => item.paid);
  const paidAmount = paidItems.reduce((sum: number, item: any) => sum + item.product.price * item.quantity, 0);
  const unpaidAmount = totalAmount - paidAmount;

  // Format date
  const saleDate = new Date(sale.sale_date).toLocaleString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="card transform overflow-hidden bg-white transition-all duration-200 hover:shadow-lg">
      {/* Receipt Header */}
      <div className="bg-primary-dark -m-5 mb-0 p-4 text-white">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">فاکتور فروش</h3>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs">شماره: {sale.id.substring(0, 8)}</span>
        </div>
      </div>

      {/* Customer & Date Info */}
      <div className="border-card-border flex justify-between border-b border-dashed p-4">
        <div>
          <p className="text-text-light text-sm">نام مشتری:</p>
          <p className="font-medium">{sale.customer_name || "مشتری ناشناس"}</p>
        </div>
        <div className="text-left">
          <p className="text-text-light text-sm">تاریخ:</p>
          <p className="text-sm font-medium">{saleDate}</p>
        </div>
      </div>

      {/* Items List */}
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
            {sale.sale_items.map((item: any) => (
              <tr key={item.id} className="hover:bg-accent-3">
                <td className="flex items-center gap-2 py-3">
                  {item.product?.image && (
                    <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="32,32"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <span>{`${item.product.type} طرح ${item.product.design} ${item.product.color}`}</span>
                </td>
                <td className="py-3 text-center">{item.quantity.toLocaleString("fa-IR")}</td>
                <td className="py-3 text-center">{item.product.price.toLocaleString("fa-IR")}</td>
                <td className="py-3 text-left">{(item.product.price * item.quantity).toLocaleString("fa-IR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Receipt Footer */}
      <div className="bg-accent-3 border-card-border -mx-5 mt-4 -mb-5 border-t p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-medium">جمع کل:</span>
          <span className="font-bold">{totalAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm">مبلغ پرداخت شده:</span>
          <span className="text-success font-medium">{paidAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        {unpaidAmount > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-sm">مبلغ پرداخت نشده:</span>
            <span className="text-error font-medium">{unpaidAmount.toLocaleString("fa-IR")} تومان</span>
          </div>
        )}
      </div>
    </div>
  );
}
