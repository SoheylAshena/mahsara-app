import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

const useSales = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [sales, setSales] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSales = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("sales").select(`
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
    if (!error) setSales(data || []);
    setLoading(false);
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");
    if (!error) setProducts(data || []);
  };

  useEffect(() => {
    fetchSales();
    fetchProducts();

    const subscription = supabase
      .channel("sales-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "sales",
        },
        () => {
          fetchSales();
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  return { sales, products, loading };
};

export default useSales;
