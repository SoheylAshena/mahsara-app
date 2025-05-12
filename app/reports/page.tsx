"use client";

import React from "react";
import Loading from "@/features/layout/components/Loading";
import ReportFilters from "@/features/Reports/components/ReportFilters";
import BestSellingProducts from "@/features/Reports/components/BestSellingProducts";
import RevenueStats from "@/features/Reports/components/RevenueStats";
import ChartsSection from "@/features/Reports/components/ChartsSection";
import { useReports } from "@/features/Reports/hooks/useReports";

export default function ReportsPage() {
  const {
    loading,
    salesData,
    productData,
    selectedPeriod,
    handlePeriodChange,
    totalRevenue,
    totalSales,
    avgOrderValue,
    paidPercentage,
  } = useReports();

  if (loading) {
    return <Loading />;
  }

  return (
    <main className="bg-background mx-auto mt-20 min-h-screen w-full max-w-7xl px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col items-center justify-between md:flex-row">
          <h1 className="mb-4 text-2xl font-bold md:mb-0">گزارشات مالی</h1>
          <ReportFilters onPeriodChange={handlePeriodChange} />
        </div>

        <div className="mb-6 text-sm text-[var(--color-text-light)]">
          گزارشات برای دوره: <span className="font-medium">{selectedPeriod.label}</span> ({selectedPeriod.start} تا{" "}
          {selectedPeriod.end})
        </div>

        <RevenueStats
          totalSales={totalSales}
          totalRevenue={totalRevenue}
          avgOrderValue={avgOrderValue}
          paidPercentage={paidPercentage}
        />

        <ChartsSection salesData={salesData} periodLabel={selectedPeriod.label} />

        <div className="card">
          <h2 className="mb-4 text-xl font-semibold">محصولات پرفروش</h2>
          <BestSellingProducts products={productData} sales={salesData} />
        </div>
      </div>
    </main>
  );
}
