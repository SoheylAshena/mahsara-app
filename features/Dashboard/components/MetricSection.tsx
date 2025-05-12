import React from "react";
import MetricCard from "./MetricCard";
import { SalesDataType, ProductsDataType, SaleItemsDataType } from "@/types";
import { calculateStats } from "../utils/calculateStats";

interface MetricSectionProps {
  data: {
    sales: SalesDataType;
    products: ProductsDataType;
    saleItems: SaleItemsDataType;
  };
}

const MetricSection: React.FC<MetricSectionProps> = ({ data }) => {
  const { sales, products, saleItems } = data;

  const stats = calculateStats(sales, products, saleItems);

  return (
    <div className="mx-auto mb-8 grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
      <MetricCard title="تعداد فاکتورها" value={stats.totalSales || 0} />
      <MetricCard title="مجموع فروش" value={stats.totalRevenue || 0} />
      <MetricCard title="فروش پرداخت شده" value={stats.totalPaidSales || 0} />
      <MetricCard title="فروش پرداخت نشده" value={stats.notPaidSales || 0} />
      <MetricCard title="ارزش دارایی ها" value={stats.totalAssetValue || 0} />
    </div>
  );
};

export default MetricSection;
