import React from "react";

interface CustomerHeaderProps {
  onAddCustomer: () => void;
}

export default function CustomerHeader({ onAddCustomer }: CustomerHeaderProps) {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <h1 className="text-3xl font-bold">مدیریت مشتریان</h1>
      <button className="btn-primary max-w-xs" onClick={onAddCustomer}>
        افزودن مشتری جدید
      </button>
    </div>
  );
}
