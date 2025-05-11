import { supabase } from "./supabaseClient";

export async function getSalesData() {
  const { data: sales, error } = await supabase.from("sales").select(`
      id,
      customer_name,
      sale_date,
      sale_items (
        id,
        quantity,
        paid,
        product_id,
        product:product_id (
          id,
          name,
          type,
          design,
          size,
          color,
          price,
          image
        )
      )
    `);

  if (error) {
    console.error("Error fetching sales:", error);
    return { sales: [] };
  }

  return { sales: sales || [] };
}
