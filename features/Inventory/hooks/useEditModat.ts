import { supabase } from "@/services/supabaseClient";
import { ProductsDataType } from "@/types";
import { useState } from "react";

export const useEditModat = (product: ProductsDataType) => {
  const [stockValue, setStockValue] = useState<number>(product.stock);
  const [priceValue, setPriceValue] = useState<number>(product.price);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError("");
      const { error: supabaseError } = await supabase
        .from("products")
        .update({ stock: stockValue, price: priceValue })
        .eq("id", product.id);

      if (supabaseError) {
        throw supabaseError;
      }

      return { success: true };
    } catch {
      setError("ارتباط با سرور برقرار نشد");
      return { success: false };
    } finally {
      setIsSaving(false);
    }
  };

  return {
    stockValue,
    priceValue,
    setStockValue,
    setPriceValue,
    handleSave,
    isSaving,
    error,
  };
};
