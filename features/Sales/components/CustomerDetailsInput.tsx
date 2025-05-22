import React from "react";

interface CustomerDetailsInputProps {
  customerName: string;
  setCustomerName: (value: string) => void;
  disabled: boolean;
}

const CustomerDetailsInput: React.FC<CustomerDetailsInputProps> = ({
  customerName,
  setCustomerName,
  disabled,
}) => {
  return (
    <div className="border-b border-gray-200 pb-8 transition-all duration-300">
      <label className="mb-3 block text-sm font-semibold text-gray-700">مشخصات مشتری</label>
      <input
        type="text"
        placeholder="نام مشتری"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-gray-800 shadow-sm transition-all duration-200 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={disabled}
      />
    </div>
  );
};

export default CustomerDetailsInput;
