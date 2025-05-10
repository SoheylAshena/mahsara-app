export interface Product {
  id: string;
  type: string;
  design: string;
  color?: string;
  stock: number;
  name?: string;
  price: number;
  image?: string;
}

export interface SaleItem {
  product_id: string;
  quantity: number;
  paid: boolean;
}

export interface ValidationError {
  type: "VALIDATION" | "SERVER";
  message: string;
}

export type SalesDataPoint = {
  date: string;
  revenue: number;
};

export type SaleObject = {
  id: string;
  sale_date: string;
  totalSaleAmount: number;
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
