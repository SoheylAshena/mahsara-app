import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TooltipItem,
  ChartData,
  ChartOptions,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface DataPoint {
  date: string;
  revenue: number;
}

interface ChartConfig {
  chartData: ChartData<"bar", number[]>;
  options: ChartOptions<"bar">;
}

export function prepareRevenueChartData(data: DataPoint[]): ChartConfig {
  // Format dates for display (show every 3th label to avoid cluttering)
  const labels = data.map((item, index) => {
    return index % 3 === 0
      ? new Date(item.date).toLocaleDateString("fa-IR", {
          day: "numeric",
          month: "numeric",
        })
      : "";
  });

  // Format data for Chart.js
  const chartData: ChartData<"bar", number[]> = {
    labels,
    datasets: [
      {
        label: "درآمد",
        data: data.map((item) => item.revenue),
        backgroundColor: "#999",
        hoverBackgroundColor: "#000",
        barThickness: "flex",
      },
    ],
  };

  // Chart.js options
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (tickValue) => {
            if (typeof tickValue === "number") {
              return `${tickValue.toLocaleString("fa-IR")} تومان`;
            }
            return tickValue;
          },
          font: {
            family: "inherit",
          },
        },
        grid: {
          color: "#999",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: "inherit",
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          title: (tooltipItems: TooltipItem<"bar">[]) => {
            const dataIndex = tooltipItems[0].dataIndex;
            // Access original data array to get the correct date for the tooltip title
            // This assumes 'data' array is accessible here, which it is as it's passed to the function
            return new Date(data[dataIndex].date).toLocaleDateString("fa-IR");
          },
          label: (context: TooltipItem<"bar">) => {
            const value = context.raw as number;
            return `${value.toLocaleString("fa-IR")} تومان`;
          },
        },
        titleFont: {
          family: "inherit",
        },
        bodyFont: {
          family: "inherit",
        },
        rtl: true,
        padding: 10,
      },
    },
  };

  return { chartData, options };
}
