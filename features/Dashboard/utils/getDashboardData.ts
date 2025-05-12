import { getProductsData } from "@/lib/data/getProductsData";
import { getSaleItemsData } from "@/lib/data/getSaleItemsData";
import { getSalesData } from "@/lib/data/getSalesData";

const getDashboardData = async () => {
  const { sales } = await getSalesData();
  const { products } = await getProductsData();
  const { saleItems } = await getSaleItemsData();

  return { sales, products, saleItems };
};
export default getDashboardData;
