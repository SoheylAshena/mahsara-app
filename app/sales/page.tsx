import Link from "next/link";

import { getProductsData } from "@/lib/data/getProductsData";
import { getSalesData } from "@/lib/data/getSalesData";

import SaleForm from "@/features/Sales/components/SaleForm";
import SaleCard from "@/features/Sales/components/SaleCard";
import SalesRefresher from "@/components/SalesRefresher";
import SaleItemRefresher from "@/components/SaleItemRefresher";

const SalesPage = async () => {
  const { sales } = await getSalesData();
  const { products } = await getProductsData();

  return (
    <main className="bg-background min-h-screen w-full p-5 max-md:pt-20">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col items-center">
          <h1 className="text-secondary-dark mb-2 text-3xl font-bold">سیستم مدیریت فروش</h1>
          <p className="text-text-light mb-2">ثبت و مشاهده فاکتورهای فروش محصولات مهسارا</p>
          <div className="bg-primary mx-auto h-1 w-32 rounded-full" />
        </div>

        {/* Sale Form Button */}
        <div className="card bg-surface rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">ثبت فروش جدید</h2>
            <Link
              href="/sales?showSaleModal=true"
              className="bg-primary hover:bg-primary-dark rounded-lg px-4 py-2 text-white transition-colors"
            >
              + فروش جدید
            </Link>
          </div>
        </div>

        {/* Sales List */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">لیست فاکتورهای فروش</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sales
              .sort((a, b) => new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime())
              .map((sale) => (
                <SaleCard key={sale.id} sale={sale} />
              ))}
          </div>
        </div>
      </div>

      {/* Modal Component */}
      <SaleForm products={products} />

      <SalesRefresher />
      <SaleItemRefresher />
    </main>
  );
};

export const dynamic = "force-dynamic";

export default SalesPage;
