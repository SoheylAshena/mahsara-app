import { supabase } from "@/services/supabaseClient";

export async function getSaleItemsData() {
  const { data: saleItems, error: saleItemsError } = await supabase
    .from("sale_items")
    .select("sale_id(sale_date),quantity,product_id(id,price),paid");
  if (saleItemsError) throw saleItemsError;

  return { saleItems };
}
