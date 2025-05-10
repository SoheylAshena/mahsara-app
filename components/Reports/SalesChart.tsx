"use client";

import React, { useEffect, useRef } from "react";

interface Sale {
  id: string;
  sale_date: string;
  total_amount: number;
  customer_name?: string;
  paid: boolean;
}

interface SalesChartProps {
  data: Sale[];
  period: string;
}

const SalesChart: React.FC<SalesChartProps> = ({ data, period }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  // Convert data for chart
  const processChartData = () => {
    if (!data || !data.length) return [];

    // Group sales by date
    const salesByDate = data.reduce((acc: Record<string, number>, sale) => {
      const date = sale.sale_date.split("T")[0];
      acc[date] = (acc[date] || 0) + (sale.total_amount || 0);
      return acc;
    }, {});

    // Convert to array format for rendering
    return Object.entries(salesByDate).map(([date, amount]) => ({
      date,
      amount,
    }));
  };

  useEffect(() => {
    if (!chartRef.current) return;

    const chartData = processChartData();
    if (!chartData.length) return;

    const chartContainer = chartRef.current;
    chartContainer.innerHTML = "";

    // Find max amount for scaling
    const maxAmount = Math.max(...chartData.map((d) => d.amount), 1);

    // Create chart elements
    const chartWrapper = document.createElement("div");
    chartWrapper.className = "flex flex-col h-full";

    // Create chart header with legend
    const chartHeader = document.createElement("div");
    chartHeader.className = "flex justify-end mb-4";

    const legendItem = document.createElement("div");
    legendItem.className = "flex items-center";

    const legendColor = document.createElement("div");
    legendColor.className = "w-3 h-3 bg-[var(--color-primary)] rounded-sm mr-2";

    const legendText = document.createElement("span");
    legendText.className = "text-sm text-[var(--color-text-light)]";
    legendText.textContent = "فروش (تومان)";

    legendItem.appendChild(legendColor);
    legendItem.appendChild(legendText);
    chartHeader.appendChild(legendItem);

    // Create chart area
    const chartArea = document.createElement("div");
    chartArea.className = "flex-1 flex items-end space-x-1 relative";

    // Add data points
    chartData.forEach((dataPoint) => {
      const barContainer = document.createElement("div");
      barContainer.className = "flex-1 flex flex-col items-center";

      // Calculate height based on percentage
      const heightPercentage = (dataPoint.amount / maxAmount) * 100;

      // Create bar
      const bar = document.createElement("div");
      bar.className =
        "w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] rounded-t transition-all duration-200";
      bar.style.height = `${heightPercentage}%`;
      bar.title = `${new Date(dataPoint.date).toLocaleDateString(
        "fa-IR"
      )}: ${dataPoint.amount.toLocaleString()} تومان`;

      // Create label
      const label = document.createElement("div");
      label.className =
        "text-xs mt-2 text-[var(--color-text-light)] whitespace-nowrap overflow-hidden";

      // Format date based on period
      const displayDate = new Date(dataPoint.date).toLocaleDateString("fa-IR", {
        month: "short",
        day: "numeric",
      });

      label.textContent = displayDate;

      barContainer.appendChild(bar);
      barContainer.appendChild(label);
      chartArea.appendChild(barContainer);
    });

    // Add amount markers on y-axis
    const yAxis = document.createElement("div");
    yAxis.className =
      "absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between text-xs text-right text-[var(--color-text-light)] pr-2";

    const topMarker = document.createElement("div");
    topMarker.textContent = maxAmount.toLocaleString();

    const middleMarker = document.createElement("div");
    middleMarker.textContent = Math.round(maxAmount / 2).toLocaleString();

    const bottomMarker = document.createElement("div");
    bottomMarker.textContent = "0";

    yAxis.appendChild(topMarker);
    yAxis.appendChild(middleMarker);
    yAxis.appendChild(bottomMarker);

    // Add grid lines
    const gridLines = document.createElement("div");
    gridLines.className =
      "absolute left-16 right-0 top-0 bottom-0 flex flex-col justify-between pointer-events-none";

    const topLine = document.createElement("div");
    topLine.className =
      "border-t border-dashed border-[var(--color-card-border)] w-full";

    const middleLine = document.createElement("div");
    middleLine.className =
      "border-t border-dashed border-[var(--color-card-border)] w-full";

    const bottomLine = document.createElement("div");
    bottomLine.className =
      "border-t border-dashed border-[var(--color-card-border)] w-full";

    gridLines.appendChild(topLine);
    gridLines.appendChild(middleLine);
    gridLines.appendChild(bottomLine);

    // Assemble chart
    chartWrapper.appendChild(chartHeader);
    chartArea.appendChild(yAxis);
    chartArea.appendChild(gridLines);
    chartWrapper.appendChild(chartArea);
    chartContainer.appendChild(chartWrapper);
  }, [data, period]);

  return (
    <div className="h-full w-full">
      {data.length === 0 ? (
        <div className="h-full flex items-center justify-center text-[var(--color-text-light)]">
          داده‌ای برای نمایش وجود ندارد
        </div>
      ) : (
        <div ref={chartRef} className="h-full"></div>
      )}
    </div>
  );
};

export default SalesChart;
