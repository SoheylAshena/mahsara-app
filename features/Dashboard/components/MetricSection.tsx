"use client";

import React, { useState } from "react";
import MetricCard from "./MetricCard";
import { SalesDataType, ProductsDataType, SaleItemsDataType } from "@/types";
import { calculateStats } from "../utils/calculateStats";
import TimeFrame from "@/components/TimeFrame";

interface MetricSectionProps {
  data: {
    sales: SalesDataType;
    products: ProductsDataType;
    saleItems: SaleItemsDataType;
  };
}

const MetricSection: React.FC<MetricSectionProps> = ({ data }) => {
  const { sales, products, saleItems } = data;

  const [timeFrame, setTimeFrame] = useState<number>(30);

  const stats = calculateStats(sales, products, saleItems, timeFrame);

  return (
    <div className="bg-surface mx-auto mb-5 max-w-7xl rounded-md p-5 shadow-sm">
      <div className="mb-8 flex flex-col justify-between max-md:items-center md:flex-row">
        <h2 className="text-2xl font-bold text-gray-800 max-md:mb-5">
          <span>آمار و شاخص‌ها</span>
        </h2>
        <TimeFrame timeFrame={timeFrame} setTimeFrame={setTimeFrame} />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <MetricCard
          title="تعداد فاکتورها"
          value={stats.totalSales || 0}
          icon="receipt"
          color="blue"
        />
        <MetricCard title="مجموع فروش" value={stats.totalRevenue || 0} icon="money" color="green" />
        <MetricCard
          title="فروش پرداخت شده"
          value={stats.totalPaidSales || 0}
          icon="check-circle"
          color="indigo"
        />
        <MetricCard
          title="فروش پرداخت نشده"
          value={stats.notPaidSales || 0}
          icon="alert-circle"
          color="amber"
        />
        <MetricCard
          title="ارزش دارایی ها"
          value={stats.totalAssetValue || 0}
          icon="trending-up"
          color="purple"
        />
      </div>
    </div>
  );
};

export default MetricSection;
