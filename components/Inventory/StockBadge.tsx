import React from "react";
import { FaCheck, FaTimes, FaExclamationTriangle } from "react-icons/fa";

interface StockBadgeProps {
  stock: number;
}

const StockBadge: React.FC<StockBadgeProps> = ({ stock }) => {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
        <FaTimes className="mr-1" size={10} />
        تمام شده
      </span>
    );
  } else if (stock < 5) {
    return (
      <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
        <FaExclamationTriangle className="mr-1" size={10} />
        موجودی کم
      </span>
    );
  } else {
    return (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
        <FaCheck className="mr-1" size={10} />
        موجودی کافی
      </span>
    );
  }
};

export default StockBadge;
