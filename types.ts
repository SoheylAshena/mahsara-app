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

export interface SelectedItemsProps {
  item: SaleItem;
  products: Product[];
  remainingQuantities: Map<string, number>;
  setSelectedItems: React.Dispatch<React.SetStateAction<SaleItem[]>>;
  index: number;
  disabled: boolean;
}
