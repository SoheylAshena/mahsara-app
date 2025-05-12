import { SalesDataType } from "@/types";

export const processRevenueData = (salesData: SalesDataType): { date: string; revenue: number }[] => {
  if (!salesData || salesData.length === 0) {
    return [];
  }

  // Create a map to store revenue by date
  const revenueByDate = new Map<string, number>();

  // Get the current date
  const today = new Date();

  // Calculate the date 30 days ago
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(today.getDate() - 29); // -29 to include today (total 30 days)

  // Process each sale
  salesData.forEach((sale) => {
    const saleDate = sale.sale_date.split("T")[0]; // Extract date part only
    const saleDateObj = new Date(saleDate);

    // Skip if sale date is before the 30-day window
    if (saleDateObj < thirtyDaysAgo) {
      return;
    }

    // Calculate revenue for this sale
    let saleRevenue = 0;
    if (sale.sale_items && sale.sale_items.length > 0) {
      sale.sale_items.forEach((item: { paid: boolean; product: { price: number }; quantity: number }) => {
        if (item.product && item.quantity) {
          saleRevenue += item.product.price * item.quantity;
        }
      });
    }

    // Add to the map, combining revenues for the same date
    if (revenueByDate.has(saleDate)) {
      revenueByDate.set(saleDate, revenueByDate.get(saleDate)! + saleRevenue);
    } else {
      revenueByDate.set(saleDate, saleRevenue);
    }
  });

  // Fill in missing dates with zero revenue within the 30-day period
  const result: { date: string; revenue: number }[] = [];
  for (let i = 0; i < 30; i++) {
    const date = new Date(thirtyDaysAgo);
    date.setDate(thirtyDaysAgo.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];

    result.push({
      date: dateStr,
      revenue: revenueByDate.get(dateStr) || 0,
    });
  }

  // Return the filled array sorted by date
  return result;
};
