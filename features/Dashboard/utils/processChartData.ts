import { SalesDataType } from "@/types";

export const processRevenueData = (
  salesData: SalesDataType[],
  timeFrame: number,
): { date: string; revenue: number }[] => {
  if (!salesData || salesData.length === 0) {
    return [];
  }

  // Create a map to store revenue by date
  const revenueByDate = new Map<string, number>();

  // Calculate the date 30 days ago
  const daysAgo = new Date();
  daysAgo.setDate(daysAgo.getDate() - (timeFrame - 1));

  // Process each sale
  salesData.forEach((sale) => {
    const saleDate = sale.sale_date.split("T")[0];

    // Calculate revenue for this sale
    let saleRevenue = 0;
    if (sale.sale_items && sale.sale_items.length > 0) {
      sale.sale_items.forEach(
        (item: { paid: boolean; product: { price: number }; quantity: number }) => {
          if (item.product && item.quantity) {
            saleRevenue += item.product.price * item.quantity;
          }
        },
      );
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
  for (let i = 0; i < timeFrame; i++) {
    const date = new Date(daysAgo);
    date.setDate(daysAgo.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];

    result.push({
      date: dateStr,
      revenue: revenueByDate.get(dateStr) || 0,
    });
  }

  // Return the filled array sorted by date
  return result;
};
