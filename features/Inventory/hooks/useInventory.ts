import { useState, useEffect } from "react";
import { supabase } from "@/services/supabaseClient";
import { Product } from "@/types";

interface InventoryFilters {
  searchQuery: string;
  stockFilter: "all" | "low" | "out";
  sortBy: "name" | "price" | "stock";
  sortDirection: "asc" | "desc";
}

export function useInventory() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<InventoryFilters>({
    searchQuery: "",
    stockFilter: "all",
    sortBy: "stock",
    sortDirection: "asc",
  });

  // Fetch products from the database
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const { data } = await supabase.from("products").select("*");
        if (data) {
          setProducts(data);
          setFilteredProducts(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Filter and sort products based on filters
  useEffect(() => {
    let result = [...products];

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name?.toLowerCase().includes(query) ||
          product.type.toLowerCase().includes(query) ||
          product.design.toLowerCase().includes(query) ||
          product.color?.toLowerCase().includes(query),
      );
    }

    // Filter by stock level
    if (filters.stockFilter === "low") {
      result = result.filter((product) => product.stock > 0 && product.stock < 5);
    } else if (filters.stockFilter === "out") {
      result = result.filter((product) => product.stock === 0);
    }

    // Sort products
    if (filters.sortBy) {
      result.sort((a, b) => {
        let valueA = a[filters.sortBy as keyof Product];
        let valueB = b[filters.sortBy as keyof Product];

        // Handle strings for proper comparison
        if (typeof valueA === "string" && typeof valueB === "string") {
          valueA = valueA.toLowerCase();
          valueB = valueB.toLowerCase();
          return filters.sortDirection === "asc" ? valueA.localeCompare(valueB) : valueB.localeCompare(valueA);
        }

        // Handle numbers and other types
        return filters.sortDirection === "asc" ? Number(valueA) - Number(valueB) : Number(valueB) - Number(valueA);
      });
    }

    setFilteredProducts(result);
  }, [products, filters]);

  const handleFilterChange = (name: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStockUpdate = async (productId: string, newStock: number) => {
    try {
      await supabase.from("products").update({ stock: newStock }).eq("id", productId);

      // Update local state
      setProducts((prevProducts) =>
        prevProducts.map((product) => (product.id === productId ? { ...product, stock: newStock } : product)),
      );
    } catch (error) {
      console.error("Error updating stock:", error);
    }
  };

  const handleAddProduct = () => {
    // Add functionality to add new product
  };

  return {
    loading,
    products,
    filteredProducts,
    filters,
    handleFilterChange,
    handleStockUpdate,
    handleAddProduct,
  };
}
