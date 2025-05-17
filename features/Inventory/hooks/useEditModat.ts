import { supabase } from "@/services/supabaseClient";
import { ProductsDataType } from "@/types";
import { useState } from "react";

export const useEditModat = (product: ProductsDataType) => {
  const [stockValue, setStockValue] = useState<number>(product.stock);
  const [priceValue, setPriceValue] = useState<number>(product.price);

  const handleSave = async () => {
    try {
      await supabase
        .from("products")
        .update({ stock: stockValue, price: priceValue })
        .eq("id", product.id);
    } catch (error) {
      console.error("Error saving stock:", error);
    }
  };

  return {
    stockValue,
    priceValue,
    setStockValue,
    setPriceValue,
    handleSave,
  };
};
