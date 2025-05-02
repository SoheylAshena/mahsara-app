import { supabase } from "@/lib/supabaseClient";
import SaleCard from "./SaleCard";
import SaleForm from "./SaleForm";

export const revalidate = 0;

export default async function ProductsPage() {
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
    console.error("Error fetching sales with details:", error);
  } else {
    console.log("Sales with items and product details:", sales);
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <SaleForm />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-text mb-8">
          تو مهسارا چیا فروختیم؟؟؟
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {sales?.map((sale) => (
            <SaleCard key={sale.id} sale={sale} />
          ))}
        </div>
      </div>
    </main>
  );
}
