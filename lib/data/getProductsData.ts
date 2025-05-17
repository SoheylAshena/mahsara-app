import { supabase } from "@/services/supabaseClient";
import { ProductsDataType } from "@/types";

export async function getProductsData() {
  const { data, error } = await supabase.from("products").select("*");

  return { products: data || [], productsError: error } as {
    products: ProductsDataType[];
    productsError: Error | null;
  };
}
