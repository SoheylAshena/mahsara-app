import { useState, useEffect } from "react";
import { supabase } from "@/services/supabaseClient";
import { Product } from "@/types";

interface FilterPeriod {
  start: string;
  end: string;
  label: string;
}

interface Sale {
  id: string;
  sale_date: string;
  total_amount: number;
  customer_name?: string;
  paid: boolean;
  items?: Array<{
    product_id: string;
    quantity: number;
  }>;
}

export function useReports() {
  const [loading, setLoading] = useState(true);
  const [salesData, setSalesData] = useState<Sale[]>([]);
  const [productData, setProductData] = useState<Product[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<FilterPeriod>({
    start: getDateRange("month").start,
    end: getDateRange("month").end,
    label: "این ماه",
  });

  // Define date ranges for filtering
  function getDateRange(period: string): { start: string; end: string } {
    const today = new Date();
    const start = new Date();

    switch (period) {
      case "week":
        start.setDate(today.getDate() - 7);
        break;
      case "month":
        start.setMonth(today.getMonth() - 1);
        break;
      case "quarter":
        start.setMonth(today.getMonth() - 3);
        break;
      case "year":
        start.setFullYear(today.getFullYear() - 1);
        break;
      default:
        start.setMonth(today.getMonth() - 1); // Default to last month
    }

    return {
      start: start.toISOString().split("T")[0],
      end: today.toISOString().split("T")[0],
    };
  }

  // Handle period change
  const handlePeriodChange = (period: string) => {
    const range = getDateRange(period);
    let label = "";

    switch (period) {
      case "week":
        label = "هفته اخیر";
        break;
      case "month":
        label = "ماه اخیر";
        break;
      case "quarter":
        label = "سه ماه اخیر";
        break;
      case "year":
        label = "سال اخیر";
        break;
    }

    setSelectedPeriod({
      start: range.start,
      end: range.end,
      label,
    });
  };

  // Fetch report data
  useEffect(() => {
    async function fetchReportData() {
      try {
        setLoading(true);

        // Fetch sales within selected date range
        const { data: sales } = await supabase
          .from("sales")
          .select("*")
          .gte("sale_date", selectedPeriod.start)
          .lte("sale_date", selectedPeriod.end)
          .order("sale_date", { ascending: true });

        if (sales) {
          setSalesData(sales as Sale[]);
        }

        // Fetch product data for best-selling products
        const { data: products } = await supabase.from("products").select("*");

        if (products) {
          setProductData(products);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching report data:", error);
        setLoading(false);
      }
    }

    fetchReportData();
  }, [selectedPeriod]);

  // Calculate summary stats
  const totalRevenue = salesData.reduce((sum: number, sale: Sale) => sum + (sale.total_amount || 0), 0);
  const totalSales = salesData.length;
  const avgOrderValue = totalSales ? Math.round(totalRevenue / totalSales) : 0;
  const paidSales = salesData.filter((sale: Sale) => sale.paid).length;
  const paidPercentage = totalSales ? Math.round((paidSales / totalSales) * 100) : 0;

  return {
    loading,
    salesData,
    productData,
    selectedPeriod,
    handlePeriodChange,
    totalRevenue,
    totalSales,
    avgOrderValue,
    paidPercentage,
  };
}
