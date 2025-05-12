import { Product, SaleObject, SalesDataPoint } from "@/types";

interface SaleItemWithProduct extends Omit<SaleObject, "totalSaleAmount"> {
  quantity: number;
  product_id: {
    // This might need to be adjusted based on the actual data structure from Supabase
    id: string;
    price: number;
  };
  paid: boolean;
}

interface DashboardStats {
  totalSales: number;
  totalRevenue: number;
  averageOrderValue: number;
  lowStockCount: number;
  notPaidSales: number;
  totalAssetValue: number;
}

// Helper function to calculate dashboard statistics
export function calculateDashboardStats(
  sales: any[], // Replace 'any' with actual type if possible
  products: Product[],
  saleItems: SaleItemWithProduct[],
): DashboardStats {
  const totalRevenue = saleItems
    .filter((item) => item.paid)
    .reduce((sum, item) => sum + (item.product_id.price * item.quantity || 0), 0);

  const notPaidSales = saleItems
    .filter((item) => !item.paid)
    .reduce((sum, item) => sum + (item.product_id.price * item.quantity || 0), 0);

  const totalSales = sales.length;

  const averageOrderValue = totalSales ? totalRevenue / totalSales : 0;

  const lowStockCount = products.filter((p) => p.stock < 5).length;

  const totalAssetValue = products.reduce((sum, p) => sum + (p.price * p.stock || 0), 0);

  return {
    totalSales,
    totalRevenue,
    averageOrderValue: Math.round(averageOrderValue), // Rounding for display
    lowStockCount,
    notPaidSales,
    totalAssetValue,
  };
}

// Helper function to get recent sales
export function getRecentSales(sales: any[], saleItems: SaleItemWithProduct[]): SaleObject[] {
  const salesWithData = sales.map((sale) => {
    const saleObject = saleItems.filter((item) => item.sale_id === sale.id);
    const totalSaleAmount = saleObject.reduce((sum, item) => sum + (item.product_id.price * item.quantity || 0), 0);
    return {
      ...sale,
      totalSaleAmount,
    };
  });

  // Sort by sale_date in descending order and take the first 5
  return salesWithData.sort((a, b) => new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime()).slice(0, 5);
}

// Helper function to get top products
export function getTopProducts(
  products: Product[],
  saleItems: SaleItemWithProduct[],
): (Product & { totalSaleAmount: number })[] {
  const productsWithSaleAmount = products.map((product) => {
    const saleItemsForProduct = saleItems.filter((item) => item.product_id.id === product.id);
    const totalSaleAmount = saleItemsForProduct.reduce((sum, item) => sum + (item.quantity || 0), 0);
    return {
      ...product,
      totalSaleAmount,
    };
  });
  // Sort by totalSaleAmount in descending order and take the first 5
  return productsWithSaleAmount.sort((a, b) => b.totalSaleAmount - a.totalSaleAmount).slice(0, 5);
}

// Helper function to prepare data for the revenue chart
export function prepareRevenueChartData(sales: any[], saleItems: SaleItemWithProduct[]): SalesDataPoint[] {
  const salesWithData = sales.map((sale) => {
    const saleObject = saleItems.filter((item) => item.sale_id === sale.id);
    const totalSaleAmount = saleObject.reduce((sum, item) => sum + (item.product_id.price * item.quantity || 0), 0);
    return {
      ...sale,
      totalSaleAmount,
    };
  });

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
  return salesByDay;
}
