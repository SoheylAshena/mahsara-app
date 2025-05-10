import React from "react";

interface CustomerSearchProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function CustomerSearch({ searchQuery, onSearchChange }: CustomerSearchProps) {
  return (
    <div className="mb-6">
      <label htmlFor="search-customers" className="form-label">
        جستجوی مشتری
      </label>
      <div className="relative">
        <input
          id="search-customers"
          type="text"
          className="form-input pl-10"
          placeholder="جستجو بر اساس نام، شماره تلفن، یا ایمیل..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className="text-[var(--color-text-light)]">🔍</span>
        </div>
      </div>
    </div>
  );
}
