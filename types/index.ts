/* eslint-disable @typescript-eslint/no-explicit-any */
export type SaleItemsDataType = any;
export type SalesDataType = any;
export type ProductsDataType = any;

export interface ValidationError {
  type: "VALIDATION" | "SERVER";
  message: string;
}

export type SalesDataPoint = {
  date: string;
  revenue: number;
};

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  total_purchases?: number;
  total_spent?: number;
  last_purchase_date?: string;
  created_at: string;
}

export interface Feature {
  icon: React.ElementType;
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
