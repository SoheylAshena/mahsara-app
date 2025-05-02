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
