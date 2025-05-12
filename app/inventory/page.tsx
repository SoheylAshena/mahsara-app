"use client";

import React from "react";
import Loading from "@/features/layout/components/Loading";
import InventoryTable from "@/features/Inventory/components/InventoryTable";
import InventoryFilters from "@/features/Inventory/components/InventoryFilters";
import InventorySummary from "@/features/Inventory/components/InventorySummary";
import InventoryHeader from "@/features/Inventory/components/InventoryHeader";
import { useInventory } from "@/features/Inventory/hooks/useInventory";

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
