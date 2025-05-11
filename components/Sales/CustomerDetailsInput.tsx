import React from "react";

interface CustomerDetailsInputProps {
  customerName: string;
  setCustomerName: (value: string) => void;
  disabled: boolean;
}

const CustomerDetailsInput: React.FC<CustomerDetailsInputProps> = ({ customerName, setCustomerName, disabled }) => {
  return (
    <div className="border-card-border border-b pb-6">
      <label className="form-label">مشخصات مشتری</label>
      <input
        type="text"
        placeholder="نام مشتری"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="border-accent-1 bg-background placeholder:text-text-light focus:border-primary w-full rounded-xl border p-3 transition-colors duration-200 outline-none"
        disabled={disabled}
      />
    </div>
  );
};

export default CustomerDetailsInput;
