/* eslint-disable @typescript-eslint/no-explicit-any */
// components/SaleCard.tsx
"use client";

// import Image from "next/image"; // No longer needed here
import SaleCardHeader from "./SaleCardHeader";
import SaleCardCustomerInfo from "./SaleCardCustomerInfo";
import SaleCardItemsList from "./SaleCardItemsList";
import SaleCardFooter from "./SaleCardFooter";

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
      <SaleCardHeader saleId={sale.id} />

      {/* Customer & Date Info */}
      <SaleCardCustomerInfo customerName={sale.customer_name} saleDate={saleDate} />

      {/* Items List */}
      <SaleCardItemsList items={sale.sale_items} />

      {/* Receipt Footer */}
      <SaleCardFooter totalAmount={totalAmount} paidAmount={paidAmount} unpaidAmount={unpaidAmount} />
    </div>
  );
}
