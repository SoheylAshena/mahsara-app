import React from "react";

interface StockBadgeProps {
  stock: number;
}

const StockBadge: React.FC<StockBadgeProps> = ({ stock }) => {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800 ring-1 ring-red-500/20 ring-inset">
        تمام شده
      </span>
    );
  } else if (stock < 5) {
    return (
      <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-medium text-yellow-800 ring-1 ring-yellow-500/20 ring-inset">
        موجودی کم
      </span>
    );
  } else {
    return (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800 ring-1 ring-green-500/20 ring-inset">
        موجودی کافی
      </span>
    );
  }
};

export default StockBadge;
