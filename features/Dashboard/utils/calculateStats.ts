import { ProductsDataType, SalesDataType, SaleItemsDataType } from "@/types";

export function calculateStats(
  sales: SalesDataType[],
  products: ProductsDataType[],
  saleItems: SaleItemsDataType[],
  timeFrame: number,
) {
  const frameDate = new Date();
  frameDate.setDate(frameDate.getDate() - (timeFrame - 1));
  const frameDateString = frameDate.toISOString().split("T")[0];

  const totalRevenue = saleItems
    .filter(
      (saleItem) =>
        new Date(saleItem.sale_id.sale_date).toISOString().split("T")[0] >= frameDateString,
    )
    .reduce(
      (sum: number, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity,
      0,
    );

  const notPaidSales = saleItems
    .filter((saleItem) => !saleItem.paid)
    .filter(
      (saleItem) =>
        new Date(saleItem.sale_id.sale_date).toISOString().split("T")[0] >= frameDateString,
    )
    .reduce((sum, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity, 0);

  const totalSales = sales.filter(
    (sale) => new Date(sale.sale_date).toISOString().split("T")[0] >= frameDateString,
  ).length;

  const totalAssetValue = products.reduce((sum, p) => sum + (p.price * p.stock || 0), 0);

  const totalPaidSales = saleItems
    .filter((saleItem) => saleItem.paid)
    .filter(
      (saleItem) =>
        new Date(saleItem.sale_id.sale_date).toISOString().split("T")[0] >= frameDateString,
    )
    .reduce((sum, saleItem) => sum + (saleItem.product_id.price || 0) * saleItem.quantity, 0);

  return {
    totalSales,
    totalRevenue,
    notPaidSales,
    totalAssetValue,
    totalPaidSales,
  };
}
