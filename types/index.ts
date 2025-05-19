/* eslint-disable @typescript-eslint/no-explicit-any */
export type SaleItemsDataType = any;
export type SalesDataType = any;
export type ProductsDataType = any;

export interface LayoutProps {
  children: React.ReactNode;
}

export interface ValidationError {
  type: "VALIDATION" | "SERVER";
  message: string;
}

export type SalesDataPoint = {
  date: string;
  revenue: number;
};

export interface Feature {
  path: string;
  title: string;
  description: string;
}

export interface FiltersState {
  searchQuery: string;
  stockFilter: "all" | "low" | "out";
  sortBy: "name" | "price" | "stock";
  sortDirection: "asc" | "desc";
}
