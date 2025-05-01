import { supabase } from "@/lib/supabaseClient";

export default async function ProductsPage() {
  const { data: products, error } = await supabase.from("products").select("*");

  if (error) {
    // Handle error appropriately
    return <div>Error fetching products</div>;
  }

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
