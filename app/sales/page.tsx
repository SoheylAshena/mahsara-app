"use client";
import SaleCard from "./SaleCard";
import SaleForm from "./SaleForm";
import SaleCardSkeleton from "./SaleCardSkeleton";
import useSales from "./hooks/useSales";

export default function ProductsPage() {
  const { sales, products, loading } = useSales();

  return (
    <main className="min-h-screen bg-[var(--color-background)] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary-dark)] mb-4 tracking-tight">
            تو مهسارا چیا فروختیم؟؟؟
          </h1>
          <div className="h-1 w-32 bg-[var(--color-primary)] mx-auto rounded-full" />
        </div>

        <div className="bg-[var(--color-surface)] shadow-lg rounded-2xl p-6 md:p-8">
          <SaleForm products={products} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SaleCardSkeleton key={i} />
              ))
            : sales.map((sale) => <SaleCard key={sale.id} sale={sale} />)}
        </div>
      </div>
    </main>
  );
}
