"use client";

import { FiltersState } from "@/types";
import { FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";

interface InventoryFiltersProps {
  filters: FiltersState;
  setFilters: (filters: FiltersState) => void;
}

const InventoryFilters: React.FC<InventoryFiltersProps> = ({ filters, setFilters }) => {
  const handleFilterChange = (name: keyof FiltersState, value: string) => {
    setFilters({ ...filters, [name]: value });
  };

  return (
    <div className="mb-6 rounded-lg border border-gray-100 bg-white p-6 shadow-md">
      <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-800">
        <FaFilter className="mr-2 text-indigo-600" size={16} />
        فیلترهای موجودی
      </h3>
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
        {/* Search Input */}
        <div className="min-w-[250px] flex-1">
          <label htmlFor="search" className="mb-1 block text-sm font-medium text-gray-700">
            جستجو
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 pl-10 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              placeholder="جستجو بر اساس نام، نوع یا طرح..."
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <FaSearch size={14} />
            </div>
          </div>
        </div>

        {/* Stock Filter */}
        <div className="w-full md:w-48">
          <label htmlFor="stockFilter" className="mb-1 block text-sm font-medium text-gray-700">
            وضعیت موجودی
          </label>
          <div className="relative">
            <select
              id="stockFilter"
              className="w-full appearance-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 pl-9 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              value={filters.stockFilter}
              onChange={(e) => handleFilterChange("stockFilter", e.target.value)}
            >
              <option value="all">همه محصولات</option>
              <option value="low">موجودی کم</option>
              <option value="out">تمام شده</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <FaFilter size={12} />
            </div>
          </div>
        </div>

        {/* Sort By */}
        <div className="w-full md:w-48">
          <label htmlFor="sortBy" className="mb-1 block text-sm font-medium text-gray-700">
            مرتب‌سازی بر اساس
          </label>
          <select
            id="sortBy"
            className="w-full appearance-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            value={filters.sortBy}
            onChange={(e) => handleFilterChange("sortBy", e.target.value)}
          >
            <option value="name">نام</option>
            <option value="type">نوع</option>
            <option value="price">قیمت</option>
            <option value="stock">موجودی</option>
          </select>
        </div>

        {/* Sort Direction */}
        <div className="w-full md:w-48">
          <label htmlFor="sortDirection" className="mb-1 block text-sm font-medium text-gray-700">
            ترتیب
          </label>
          <div className="relative">
            <select
              id="sortDirection"
              className="w-full appearance-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 pl-9 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              value={filters.sortDirection}
              onChange={(e) => handleFilterChange("sortDirection", e.target.value)}
            >
              <option value="asc">صعودی</option>
              <option value="desc">نزولی</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              {filters.sortDirection === "asc" ? (
                <FaSortAmountUp size={12} />
              ) : (
                <FaSortAmountDown size={12} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryFilters;
