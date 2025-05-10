"use client";

import React from "react";
import Loading from "@/components/Loading";
import InventoryTable from "@/components/Inventory/InventoryTable";
import InventoryFilters from "@/components/Inventory/InventoryFilters";
import InventorySummary from "@/components/Inventory/InventorySummary";
import InventoryHeader from "@/components/Inventory/InventoryHeader";
import { useInventory } from "@/Hooks/pages/Inventory/useInventory";

export default function InventoryPage() {
  const { loading, products, filteredProducts, filters, handleFilterChange, handleStockUpdate, handleAddProduct } =
    useInventory();

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="bg-background mx-auto w-full max-w-7xl p-5">
      <InventoryHeader onAddProduct={handleAddProduct} />
      <InventorySummary products={products} />
      <InventoryFilters filters={filters} onFilterChange={handleFilterChange} />
      <InventoryTable products={filteredProducts} onStockUpdate={handleStockUpdate} />
    </main>
  );
}
