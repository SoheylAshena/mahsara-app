"use client";

import { FiltersState, ProductsDataType } from "@/types";
import InventoryFilters from "./InventoryFilters";
import InventoryTable from "./InventoryTable";
import { useEffect, useState } from "react";

interface InventoryBodyProps {
  products: ProductsDataType;
}

const InventoryBody: React.FC<InventoryBodyProps> = ({ products }) => {
  const [filteredProducts, setFilteredProducts] = useState<ProductsDataType[]>([]);
  const [filters, setFilters] = useState<FiltersState>({
    searchQuery: "",
    stockFilter: "all",
    sortBy: "name",
    sortDirection: "desc",
  });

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
        let valueA = a[filters.sortBy as keyof ProductsDataType];
        let valueB = b[filters.sortBy as keyof ProductsDataType];

        // Handle strings for proper comparison
        if (typeof valueA === "string" && typeof valueB === "string") {
          valueA = valueA.toLowerCase();
          valueB = valueB.toLowerCase();
          return filters.sortDirection === "asc"
            ? valueA.localeCompare(valueB)
            : valueB.localeCompare(valueA);
        }

        // Handle numbers and other types
        return filters.sortDirection === "asc"
          ? Number(valueA) - Number(valueB)
          : Number(valueB) - Number(valueA);
      });
    }

    setFilteredProducts(result);
  }, [products, filters]);

  return (
    <>
      <InventoryFilters filters={filters} setFilters={setFilters} />
      <InventoryTable products={filteredProducts} />
    </>
  );
};

export default InventoryBody;
