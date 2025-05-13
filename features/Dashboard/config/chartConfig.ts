import { ChartOptions, ChartData } from "chart.js";

// Revenue chart options
export const getRevenueChartOptions = (
  revenueData: { date: string; revenue: number }[],
): ChartOptions<"bar"> => {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 300,
      easing: "easeOutQuart",
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (tickValue) => {
            if (typeof tickValue === "number") {
              return `${tickValue.toLocaleString("fa-IR")} `;
            }
            return tickValue;
          },
          font: {
            family: "yekan",
            size: 12,
          },
          color: "#64748b", // Slate-500
        },
        grid: {
          color: "rgba(226, 232, 240, 0.6)", // Subtle grid lines
        },
        border: {
          display: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            family: "inherit",
            size: 11,
          },
          color: "#64748b", // Slate-500
          padding: 8,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#334155", // Slate-700
        bodyColor: "#334155", // Slate-700
        borderColor: "rgba(203, 213, 225, 0.5)", // Slate-300
        borderWidth: 1,
        callbacks: {
          title: (tooltipItems) => {
            const dataIndex = tooltipItems[0].dataIndex;
            return new Date(revenueData[dataIndex].date).toLocaleDateString("fa-IR");
          },
          label: (context) => {
            const value = context.raw as number;
            return `${value.toLocaleString("fa-IR")} تومان`;
          },
        },
        titleFont: {
          family: "inherit",
          weight: "bold",
        },
        bodyFont: {
          family: "inherit",
        },
        rtl: true,
        padding: 12,
        cornerRadius: 8,
      },
    },
  };
};

// Format chart data for revenue chart
export const formatRevenueChartData = (
  revenueData: { date: string; revenue: number }[],
): ChartData<"bar", number[]> => {
  // Format dates for display (show every 3th label to avoid cluttering)
  const labels = revenueData.map((item, index) => {
    return index % 3 === 0
      ? new Date(item.date).toLocaleDateString("fa-IR", {
          day: "numeric",
          month: "numeric",
        })
      : "";
  });

  return {
    labels,
    datasets: [
      {
        label: "درآمد",
        data: revenueData.map((item) => item.revenue),
        backgroundColor: "rgba(79, 70, 229, 0.8)",
        hoverBackgroundColor: "rgba(79, 70, 229, 1)",
        borderWidth: 0,
        borderRadius: 2,
        barThickness: "flex" as const, // Type cast to correctly specify 'flex'
      },
    ],
  };
};
