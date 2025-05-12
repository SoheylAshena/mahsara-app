import React from "react";

interface SaleCardFooterProps {
  totalAmount: number;
  paidAmount: number;
  unpaidAmount: number;
}

const SaleCardFooter: React.FC<SaleCardFooterProps> = ({ totalAmount, paidAmount, unpaidAmount }) => {
  return (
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
  );
};

export default SaleCardFooter;
