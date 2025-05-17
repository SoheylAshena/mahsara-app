import { SalesDataType } from "@/types";
import { supabase } from "../../services/supabaseClient";

export async function getSalesData() {
  const { data, error } = await supabase
    .from("sales")
    .select(
      `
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
    `,
    )
    .order("sale_date", { ascending: false });

  return { sales: data || [], salesError: error } as {
    sales: SalesDataType[];
    salesError: Error | null;
  };
}
