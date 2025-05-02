import { supabase } from "@/lib/supabaseClient";
import ProductCard from "../../components/Products/ProductCard";

export const revalidate = 0;

export default async function ProductsPage() {
  const { data: products } = await supabase.from("products").select("*");

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-text mb-8">
          تو مهسارا چیا داریم؟؟؟
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
