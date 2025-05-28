import React from "react";

interface SaleCardFooterProps {
  totalAmount: number;
  paidAmount: number;
  unpaidAmount: number;
}

const SaleCardFooter: React.FC<SaleCardFooterProps> = ({
  totalAmount,
  paidAmount,
  unpaidAmount,
}) => {
  return (
    <>
      <div className="absolute bottom-0 w-full bg-blue-50 p-2 pb-12">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-medium">جمع کل:</span>
          <span className="font-bold">{totalAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        <div className="mb-2 flex items-center justify-between">
          <span>مبلغ پرداخت شده:</span>
          <span className="text-success font-medium">
            {paidAmount.toLocaleString("fa-IR")} تومان
          </span>
        </div>

        {unpaidAmount > 0 && (
          <div className="flex items-center justify-between">
            <span>مبلغ پرداخت نشده:</span>
            <span className="text-error font-medium">
              {unpaidAmount.toLocaleString("fa-IR")} تومان
            </span>
          </div>
        )}
      </div>

      {/* spacing */}
      <div className="h-36"></div>
    </>
  );
};

export default SaleCardFooter;
