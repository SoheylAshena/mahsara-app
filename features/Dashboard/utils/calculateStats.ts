import { ProductsDataType, SalesDataType, SaleItemsDataType } from "@/types";

export function calculateStats(sales: SalesDataType, products: ProductsDataType, saleItems: SaleItemsDataType) {
  const totalRevenue = saleItems.reduce(
    (sum, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity,
    0,
  );

  const notPaidSales = saleItems
    .filter((saleItem) => !saleItem.paid)
    .reduce((sum, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity, 0);

  const totalSales = sales.length;

  const averageOrderValue = totalSales > 0 ? totalRevenue / totalSales : 0;

  const lowStockCount = products.filter((p) => p.stock < 5).length;
  const totalAssetValue = products.reduce((sum, p) => sum + (p.price * p.stock || 0), 0);

  const totalPaidSales = saleItems
    .filter((saleItem) => saleItem.paid)
    .reduce((sum, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity, 0);

  return {
    totalSales,
    totalRevenue,
    averageOrderValue,
    lowStockCount,
    notPaidSales,
    totalAssetValue,
    totalPaidSales,
  };
}
