import React from "react";

interface SaleCardCustomerInfoProps {
  customerName: string | undefined;
  saleDate: string;
}

const SaleCardCustomerInfo: React.FC<SaleCardCustomerInfoProps> = ({ customerName, saleDate }) => {
  return (
    <div className="border-card-border flex justify-between border-b border-dashed p-4">
      <div>
        <p className="text-text-light text-sm">نام مشتری:</p>
        <p className="font-medium">{customerName || "مشتری ناشناس"}</p>
      </div>
      <div className="text-left">
        <p className="text-text-light text-sm">تاریخ:</p>
        <p className="text-sm font-medium">{saleDate}</p>
      </div>
    </div>
  );
};

export default SaleCardCustomerInfo;
