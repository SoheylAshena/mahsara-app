import { supabase } from "../../services/supabaseClient";

export async function getProductsData() {
  const { data: products, error } = await supabase.from("products").select("*");

  if (error) {
    console.error("Error fetching products:", error);
    return { products: [] };
  }

  return { products: products || [] };
}
