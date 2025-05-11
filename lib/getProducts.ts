import { supabase } from "./supabaseClient";

export async function getProducts() {
  const { data: products, error } = await supabase.from("products").select("*").order("name");

  if (error) {
    console.error("Error fetching products:", error);
    return { products: [] };
  }

  return { products: products || [] };
}
