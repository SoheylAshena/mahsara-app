import React from "react";
import { FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";

interface FiltersState {
  searchQuery: string;
  stockFilter: string;
  sortBy: string;
  sortDirection: "asc" | "desc";
}

interface InventoryFiltersProps {
  filters: FiltersState;
  onFilterChange: (name: string, value: string) => void;
}

const InventoryFilters: React.FC<InventoryFiltersProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="card mb-6">
      <div className="flex flex-col gap-4 md:flex-row">
        {/* Search Input */}
        <div className="flex-1">
          <label htmlFor="search" className="form-label">
            جستجو
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              className="form-input pl-10"
              placeholder="جستجو بر اساس نام، نوع یا طرح..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange("searchQuery", e.target.value)}
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-text-light)]">
              <FaSearch size={14} />
            </div>
          </div>
        </div>

        {/* Stock Filter */}
        <div className="w-full md:w-48">
          <label htmlFor="stockFilter" className="form-label">
            وضعیت موجودی
          </label>
          <div className="relative">
            <select
              id="stockFilter"
              className="form-input pl-8"
              value={filters.stockFilter}
              onChange={(e) => onFilterChange("stockFilter", e.target.value)}
            >
              <option value="all">همه محصولات</option>
              <option value="low">موجودی کم</option>
              <option value="out">تمام شده</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-text-light)]">
              <FaFilter size={12} />
            </div>
          </div>
        </div>

        {/* Sort By */}
        <div className="w-full md:w-48">
          <label htmlFor="sortBy" className="form-label">
            مرتب‌سازی بر اساس
          </label>
          <select
            id="sortBy"
            className="form-input"
            value={filters.sortBy}
            onChange={(e) => onFilterChange("sortBy", e.target.value)}
          >
            <option value="name">نام</option>
            <option value="type">نوع</option>
            <option value="price">قیمت</option>
            <option value="stock">موجودی</option>
          </select>
        </div>

        {/* Sort Direction */}
        <div className="w-full md:w-48">
          <label htmlFor="sortDirection" className="form-label">
            ترتیب
          </label>
          <div className="relative">
            <select
              id="sortDirection"
              className="form-input pl-8"
              value={filters.sortDirection}
              onChange={(e) => onFilterChange("sortDirection", e.target.value as "asc" | "desc")}
            >
              <option value="asc">صعودی</option>
              <option value="desc">نزولی</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-text-light)]">
              {filters.sortDirection === "asc" ? <FaSortAmountUp size={12} /> : <FaSortAmountDown size={12} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryFilters;
