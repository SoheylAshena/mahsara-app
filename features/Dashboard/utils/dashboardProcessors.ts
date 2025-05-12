import { ProductsDataType, SalesDataType, SalesDataPoint, SaleItemsDataType } from "@/types";

interface Sale {
  id: string;
  sale_date?: string;
}

interface SaleItemWithProduct {
  sale_id: string;
  quantity: number;
  paid: boolean;
  product_id: Array<{ id: string | null; price: number | null }> | null;
}

type ProcessedSale = Omit<Sale, "sale_date"> & { sale_date: string; totalSaleAmount: number };

export function processSalesWithTotal(sales: Sale[], saleItems: SaleItemWithProduct[]): ProcessedSale[] {
  return sales.map((sale) => {
    const saleObject = saleItems.filter((item) => item.sale_id === sale.id);
    const totalSaleAmount = saleObject.reduce(
      (sum, item) => sum + (item.product_id?.[0]?.price || 0) * item.quantity,
      0,
    );
    return {
      ...sale,
      sale_date: sale.sale_date || "",
      totalSaleAmount,
    };
  });
}

export function getTopProducts(
  products: Product[],
  saleItems: SaleItemWithProduct[],
): (Product & { totalSaleAmount: number })[] {
  const productsWithSaleAmount = products.map((product) => {
    const saleItemsForProduct = saleItems.filter((item) => item.product_id?.[0]?.id === product.id);
    const totalSaleAmount = saleItemsForProduct.reduce((sum, item) => sum + (item.quantity || 0), 0);
    return {
      ...product,
      totalSaleAmount,
    };
  });
  return productsWithSaleAmount.sort((a, b) => b.totalSaleAmount - a.totalSaleAmount).slice(0, 5);
}

export function processSalesDataForChart(salesWithData: SaleObject[]): SalesDataPoint[] {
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
