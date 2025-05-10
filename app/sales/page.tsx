"use client";
import Loading from "@/components/Loading";
import SaleCard from "../../components/Sales/SaleCard";
import SaleForm from "../../components/Sales/SaleForm";
import useSales from "../../Hooks/pages/Sales/useSales";

export default function SalesPage() {
  const { sales, products, loading } = useSales();

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="bg-background mt-20 min-h-screen w-full p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col items-center">
          <h1 className="text-secondary-dark mb-2 text-3xl font-bold">سیستم مدیریت فروش</h1>
          <p className="text-text-light mb-2">ثبت و مشاهده فاکتورهای فروش محصولات مهسارا</p>
          <div className="bg-primary mx-auto h-1 w-32 rounded-full" />
        </div>

        {/* Sale Form Card */}
        <div className="card bg-surface rounded-xl p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">ثبت فروش جدید</h2>
          <SaleForm products={products} />
        </div>

        {/* Sales List */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">لیست فاکتورهای فروش</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[...sales]
              .sort((a, b) => new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime())
              .map((sale) => (
                <SaleCard key={sale.id} sale={sale} />
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}
