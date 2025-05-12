import { useEffect, useState } from "react";
import { Product, SaleObject, SalesDataPoint } from "@/types";
import { fetchDashboardData } from "@/lib/data/getSaleItemsData";
import {
  calculateStats,
  processSalesWithTotal,
  getTopProducts,
  processSalesDataForChart,
} from "@/features/Dashboard/utils/dashboardProcessors";

const useDash = () => {
  const [loading, setLoading] = useState(true);

  const [recentSales, setRecentSales] = useState<SaleObject[]>([]);
  const [topProducts, setTopProducts] = useState<(Product & { totalSaleAmount: number })[]>([]);
  const [salesData, setSalesData] = useState<SalesDataPoint[]>([]);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);

        const { sales, products, saleItems } = await fetchDashboardData();

        if (sales && products && saleItems) {
          const salesWithTotal = processSalesWithTotal(sales, saleItems);

          const topFiveProducts = getTopProducts(products, saleItems);
          setTopProducts(topFiveProducts);

          setRecentSales(salesWithTotal.slice(0, 5) as SaleObject[]);

          const chartData = processSalesDataForChart(salesWithTotal as SaleObject[]);
          setSalesData(chartData);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  return { loading, stats, recentSales, topProducts, salesData };
};

export default useDash;
