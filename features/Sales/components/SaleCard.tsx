/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { FiPrinter } from "react-icons/fi";
import SaleCardHeader from "./SaleCardHeader";
import SaleCardCustomerInfo from "./SaleCardCustomerInfo";
import SaleCardItemsList from "./SaleCardItemsList";
import SaleCardFooter from "./SaleCardFooter";
import PrintableReceipt from "./PrintableReceipt";

interface SaleCardProps {
  sale: any;
}

const SaleCard: React.FC<SaleCardProps> = ({ sale }) => {
  const printRef = useRef<HTMLDivElement>(null);

  // Calculate total sale amount
  const totalAmount = sale.sale_items.reduce(
    (sum: number, item: any) => sum + item.product.price * item.quantity,
    0,
  );

  // Calculate paid and unpaid amounts
  const paidItems = sale.sale_items.filter((item: any) => item.paid);
  const paidAmount = paidItems.reduce(
    (sum: number, item: any) => sum + item.product.price * item.quantity,
    0,
  );
  const unpaidAmount = totalAmount - paidAmount;

  // Format date
  const saleDate = new Date(sale.sale_date).toLocaleString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Handle print functionality
  const handlePrint = useReactToPrint({
    documentTitle: `فاکتور_${sale.id}_${sale.customer_name}`,
    contentRef: printRef,
  });

  return (
    <>
      <div className="relative h-full overflow-hidden rounded-md bg-white transition-all duration-200 hover:shadow-lg max-md:text-xs">
        <SaleCardHeader saleId={sale.id} />
        <SaleCardCustomerInfo customerName={sale.customer_name} saleDate={saleDate} />
        <SaleCardItemsList items={sale.sale_items} />
        <SaleCardFooter
          totalAmount={totalAmount}
          paidAmount={paidAmount}
          unpaidAmount={unpaidAmount}
        />
        <button
          onClick={handlePrint}
          className="absolute bottom-0 flex w-full items-center justify-center gap-2 bg-blue-500 p-2 text-white transition-all hover:bg-blue-600"
          title="چاپ فاکتور"
        >
          چاپ فاکتور
        </button>
      </div>

      {/* Hidden Printable Content */}
      <div className="hidden">
        <div ref={printRef}>
          <PrintableReceipt
            sale={sale}
            totalAmount={totalAmount}
            paidAmount={paidAmount}
            unpaidAmount={unpaidAmount}
            saleDate={saleDate}
          />
        </div>
      </div>
    </>
  );
};

export default SaleCard;
