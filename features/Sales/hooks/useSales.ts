/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "@/services/supabaseClient";
import { useEffect, useState } from "react";

const useSales = () => {
  const [sales, setSales] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSales();
    fetchProducts();

    //Supbase change listener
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
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  //Function definitions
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

  return { sales, products, loading };
};

export default useSales;
