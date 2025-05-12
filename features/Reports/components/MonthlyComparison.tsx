"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/services/supabaseClient";
import { FaArrowUp, FaArrowDown, FaMinus } from "react-icons/fa";
import { BiLoaderAlt } from "react-icons/bi";

interface Sale {
  sale_date: string;
  total_amount: number;
}

interface MonthData {
  month: string;
  monthName: string;
  revenue: number;
}

const MonthlyComparison: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [monthlyData, setMonthlyData] = useState<MonthData[]>([]);

  useEffect(() => {
    async function fetchMonthlyData() {
      try {
        setLoading(true);

        // Get last 6 months period
        const endDate = new Date();
        const startDate = new Date();
        startDate.setMonth(endDate.getMonth() - 5);

        const { data: sales } = await supabase
          .from("sales")
          .select("*")
          .gte("sale_date", startDate.toISOString().split("T")[0])
          .lte("sale_date", endDate.toISOString().split("T")[0]);

        if (sales) {
          // Group sales by month
          const monthlyRevenue: Record<string, number> = {};

          // Initialize all 6 months to ensure we have data for months with no sales
          for (let i = 0; i < 6; i++) {
            const monthDate = new Date();
            monthDate.setMonth(endDate.getMonth() - i);
            const monthKey = monthDate.toISOString().slice(0, 7); // YYYY-MM format
            monthlyRevenue[monthKey] = 0;
          }

          // Aggregate sales by month
          sales.forEach((sale: Sale) => {
            const monthKey = sale.sale_date.slice(0, 7);
            monthlyRevenue[monthKey] = (monthlyRevenue[monthKey] || 0) + (sale.total_amount || 0);
          });

          // Convert to array and sort by month
          const monthsData = Object.entries(monthlyRevenue)
            .map(([month, revenue]) => ({
              month,
              monthName: getMonthName(month),
              revenue,
            }))
            .sort((a, b) => a.month.localeCompare(b.month));

          setMonthlyData(monthsData);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching monthly data:", error);
        setLoading(false);
      }
    }

    fetchMonthlyData();
  }, []);

  // Helper function to get Persian month name
  const getMonthName = (monthStr: string) => {
    const date = new Date(monthStr + "-01");
    return date.toLocaleDateString("fa-IR", { month: "long" });
  };

  // Calculate growth percentage between months
  const calculateGrowth = (currentMonth: number, previousMonth: number) => {
    if (previousMonth === 0) return 0;
    return Math.round(((currentMonth - previousMonth) / previousMonth) * 100);
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <BiLoaderAlt className="h-8 w-8 animate-spin text-[var(--color-primary)]" />
      </div>
    );
  }

  if (monthlyData.length === 0) {
    return <div className="py-8 text-center text-[var(--color-text-light)]">داده‌ای برای نمایش وجود ندارد</div>;
  }

  return (
    <div className="space-y-4">
      {monthlyData
        .slice()
        .reverse()
        .map((month, index, array) => {
          const previousMonthRevenue = index < array.length - 1 ? array[index + 1].revenue : 0;
          const growthPercentage = calculateGrowth(month.revenue, previousMonthRevenue);

          return (
            <div key={month.month} className="rounded-md border border-[var(--color-card-border)] p-3">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-medium">{month.monthName}</div>
                <div className="text-sm">{month.revenue.toLocaleString()} تومان</div>
              </div>

              <div className="flex items-center">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-accent-3)]">
                  <div
                    className={`h-full rounded-full ${
                      growthPercentage > 0
                        ? "bg-[var(--color-success)]"
                        : growthPercentage < 0
                          ? "bg-[var(--color-error)]"
                          : "bg-[var(--color-primary)]"
                    }`}
                    style={{
                      width: `${Math.min(Math.abs(growthPercentage), 100)}%`,
                    }}
                  ></div>
                </div>

                <div
                  className={`ml-2 flex items-center text-xs font-medium ${
                    growthPercentage > 0
                      ? "text-[var(--color-success)]"
                      : growthPercentage < 0
                        ? "text-[var(--color-error)]"
                        : "text-[var(--color-text-light)]"
                  }`}
                >
                  {growthPercentage > 0 ? (
                    <FaArrowUp size={10} className="ml-1" />
                  ) : growthPercentage < 0 ? (
                    <FaArrowDown size={10} className="ml-1" />
                  ) : (
                    <FaMinus size={10} className="ml-1" />
                  )}
                  {Math.abs(growthPercentage)}%
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default MonthlyComparison;
