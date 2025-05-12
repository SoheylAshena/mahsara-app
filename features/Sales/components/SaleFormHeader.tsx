import React from "react";

interface SaleFormHeaderProps {
  onClose: () => void;
}

const SaleFormHeader: React.FC<SaleFormHeaderProps> = ({ onClose }) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-primary h-8 w-1 rounded-full" />
        <h2 className="text-secondary-dark text-xl font-bold">ثبت فروش جدید</h2>
      </div>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-700" aria-label="Close">
        ✕
      </button>
    </div>
  );
};

export default SaleFormHeader;
