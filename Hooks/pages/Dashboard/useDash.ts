import { supabase } from "@/lib/supabaseClient";
import { Product, SaleObject, SalesDataPoint } from "@/types";
import { useEffect, useState } from "react";

const useDash = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
    lowStockCount: 0,
    notPaidSales: 0,
    totalAssetValue: 0,
  });
  const [recentSales, setRecentSales] = useState<SaleObject[]>([]);
  const [topProducts, setTopProducts] = useState<(Product & { totalSaleAmount: number })[]>([]);
  const [salesData, setSalesData] = useState<SalesDataPoint[]>([]);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);

        // Fetch sales data
        const { data: sales } = await supabase.from("sales").select("*");

        // Fetch products data
        const { data: products } = await supabase.from("products").select("*");

        // Fetch sale items data
        const { data: saleItems } = await supabase
          .from("sale_items")
          .select("sale_id,quantity,product_id(id,price),paid");

        if (sales && products && saleItems) {
          // Stats calculations
          const totalRevenue = saleItems
            .filter((sale) => sale.paid)
            .reduce((sum, sale) => sum + (sale.product_id.price * sale.quantity || 0), 0);

          const notPaidSales = saleItems
            .filter((sale) => !sale.paid)
            .reduce((sum, sale) => sum + (sale.product_id.price * sale.quantity || 0), 0);

          const totalSales = sales.length;

          const averageOrderValue = totalRevenue / totalSales;

          const lowStockCount = products.filter((p) => p.stock < 5).length;

          const totalAssetValue = products.reduce((sum, p) => sum + (p.price * p.stock || 0), 0);

          //Sale calculations
          const salesWithData = sales.map((sale) => {
            const saleObject = saleItems.filter((item) => item.sale_id === sale.id);
            const totalSaleAmount = saleObject.reduce(
              (sum, item) => sum + (item.product_id.price * item.quantity || 0),
              0,
            );
            return {
              ...sale,
              totalSaleAmount,
            };
          });

          // Get top products
          const productsWithSaleAmount = products.map((product) => {
            const saleItemsForProduct = saleItems.filter((item) => item.product_id.id === product.id);
            const totalSaleAmount = saleItemsForProduct.reduce((sum, item) => sum + (item.quantity || 0), 0);
            return {
              ...product,
              totalSaleAmount,
            };
          });
          const sortedProducts = productsWithSaleAmount.sort((a, b) => b.totalSaleAmount - a.totalSaleAmount);

          setTopProducts(sortedProducts.slice(0, 5));

          setStats({
            totalSales,
            totalRevenue,
            averageOrderValue,
            lowStockCount,
            notPaidSales,
            totalAssetValue,
          });

          // Recent sales
          setRecentSales(salesWithData.slice(0, 5));

          // Process data for revenue chart
          const last30Days = Array.from({ length: 30 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (29 - i));
            return date.toISOString().split("T")[0];
          });

          const salesByDay = last30Days.map((day) => {
            const dayRevenue = salesWithData
              .filter((sale) => sale.sale_date?.startsWith(day))
              .reduce((sum, sale) => sum + (sale.totalSaleAmount || 0), 0);

            return {
              date: day,
              revenue: dayRevenue,
            };
          });
          setSalesData(salesByDay);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  return { loading, stats, recentSales, topProducts, salesData };
};

export default useDash;
