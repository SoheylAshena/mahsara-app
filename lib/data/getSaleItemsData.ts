import { supabase } from "@/services/supabaseClient";
import { SaleItemsDataType } from "@/types";

export async function getSaleItemsData() {
  const { data, error } = await supabase
    .from("sale_items")
    .select("sale_id(sale_date),quantity,product_id(id,price),paid");

  return { saleItems: data, saleItemsError: error } as {
    saleItems: SaleItemsDataType[];
    saleItemsError: Error | null;
  };
}
