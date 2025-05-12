import React from "react";

interface SaleCardHeaderProps {
  saleId: string;
}

const SaleCardHeader: React.FC<SaleCardHeaderProps> = ({ saleId }) => {
  return (
    <div className="bg-primary-dark -m-5 mb-0 p-4 text-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">فاکتور فروش</h3>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs">شماره: {saleId.substring(0, 8)}</span>
      </div>
    </div>
  );
};

export default SaleCardHeader;
