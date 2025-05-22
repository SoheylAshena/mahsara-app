import React from "react";

interface SaleFormHeaderProps {
  onClose: () => void;
}

const SaleFormHeader: React.FC<SaleFormHeaderProps> = ({ onClose }) => {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="h-10 w-2 rounded-full bg-gradient-to-b from-blue-500 to-indigo-600 shadow-lg" />
        <h2 className="text-2xl font-bold text-gray-800">ثبت فروش جدید</h2>
      </div>
      <button
        onClick={onClose}
        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-all duration-200 hover:bg-gray-100 hover:text-gray-600"
        aria-label="Close"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  );
};

export default SaleFormHeader;
