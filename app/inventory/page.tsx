import React from "react";
import InventorySummary from "@/features/Inventory/components/InventorySummary";
import InventoryHeader from "@/features/Inventory/components/InventoryHeader";
import InventoryBody from "@/features/Inventory/components/InventoryBody";

import { getProductsData } from "@/lib/data/getProductsData";

import ProductsRefresher from "@/components/ProductsRefresher";

const InventoryPage = async () => {
  const { products } = await getProductsData();

  return (
    <>
      <main className="bg-background mx-auto w-full max-w-7xl p-5 max-md:pt-20">
        <InventoryHeader />
        <InventorySummary products={products} />
        <InventoryBody products={products} />
      </main>

      {/* refresh page on realtime changes */}
      <ProductsRefresher />
    </>
  );
};

export const dynamic = "force-dynamic";

export default InventoryPage;
