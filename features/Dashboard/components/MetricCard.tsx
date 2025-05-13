interface MetricCardProps {
  title: string;
  value: number;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  trendDirection?: "positive" | "negative";
  icon?: string;
  color?: "blue" | "green" | "indigo" | "amber" | "purple" | "red";
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon = "chart-bar", color = "blue" }) => {
  const getGradient = () => {
    switch (color) {
      case "blue":
        return "from-blue-500/10 to-blue-600/5";
      case "green":
        return "from-green-500/10 to-green-600/5";
      case "indigo":
        return "from-indigo-500/10 to-indigo-600/5";
      case "amber":
        return "from-amber-500/10 to-amber-600/5";
      case "purple":
        return "from-purple-500/10 to-purple-600/5";
      case "red":
        return "from-red-500/10 to-red-600/5";
      default:
        return "from-blue-500/10 to-blue-600/5";
    }
  };

  const getIconColor = () => {
    switch (color) {
      case "blue":
        return "text-blue-500";
      case "green":
        return "text-green-500";
      case "indigo":
        return "text-indigo-500";
      case "amber":
        return "text-amber-500";
      case "purple":
        return "text-purple-500";
      case "red":
        return "text-red-500";
      default:
        return "text-blue-500";
    }
  };

  const getIcon = () => {
    switch (icon) {
      case "receipt":
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        );
      case "money":
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      case "check-circle":
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      case "alert-circle":
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      case "trending-up":
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        );
      default:
        return (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl`}
    >
      <div
        className={`absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br ${getGradient()} transition-opacity duration-500 group-hover:opacity-80`}
      ></div>

      <div className="mb-5 flex items-start justify-between">
        <div className="font-medium text-gray-500">{title}</div>
        <div className={`relative z-10 rounded-full bg-white/90 p-2 shadow-md ${getIconColor()}`}>{getIcon()}</div>
      </div>

      <div className="text-2xl font-black text-gray-800">{value.toLocaleString("fa-IR")}</div>

      <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-gradient-to-tr from-gray-50 to-gray-100 opacity-70"></div>
    </div>
  );
};

export default MetricCard;
