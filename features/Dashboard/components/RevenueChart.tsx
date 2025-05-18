"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useState } from "react";
import { Bar } from "react-chartjs-2";

import TimeFrame from "@/components/TimeFrame";
import { processRevenueData } from "../utils/processChartData";
import { formatRevenueChartData, getRevenueChartOptions } from "../config/chartConfig";

import { SalesDataType } from "@/types";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface RevenueChartProps {
  data: SalesDataType;
}

const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  const [timeFrame, setTimeFrame] = useState<number>(30);

  const revenueData = processRevenueData(data, timeFrame);

  const chartData = formatRevenueChartData(revenueData);
  const options = getRevenueChartOptions(revenueData);

  return (
    <div className="mx-auto mb-8 grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Revenue Chart Card */}
      <div className="card rounded-lg border border-gray-100 bg-white p-6 shadow-sm lg:col-span-3">
        <div className="mb-6 flex items-center justify-between max-md:flex-col">
          <h2 className="text-xl font-bold text-gray-800 max-md:mb-5">نمودار فروش</h2>
          <TimeFrame setTimeFrame={setTimeFrame} timeFrame={timeFrame} />
        </div>
        <div className="h-80 w-full transition-all duration-300">
          {data.length > 0 ? (
            <Bar data={chartData} options={options} />
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg bg-gray-50">
              <div className="flex flex-col items-center text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mb-2 h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <p>داده‌ای برای نمایش وجود ندارد</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
