import React, { useState } from "react";
import { FaCalendarWeek, FaCalendarAlt, FaChartLine } from "react-icons/fa";

interface ReportFiltersProps {
  onPeriodChange: (period: string) => void;
}

const ReportFilters: React.FC<ReportFiltersProps> = ({ onPeriodChange }) => {
  const [activePeriod, setActivePeriod] = useState("month");

  const handlePeriodClick = (period: string) => {
    setActivePeriod(period);
    onPeriodChange(period);
  };

  const periods = [
    {
      id: "week",
      label: "هفته اخیر",
      icon: <FaCalendarWeek size={12} className="ml-1" />,
    },
    {
      id: "month",
      label: "ماه اخیر",
      icon: <FaCalendarAlt size={12} className="ml-1" />,
    },
    {
      id: "quarter",
      label: "سه ماه اخیر",
      icon: <FaCalendarAlt size={12} className="ml-1" />,
    },
    {
      id: "year",
      label: "سال اخیر",
      icon: <FaChartLine size={12} className="ml-1" />,
    },
  ];

  return (
    <div className="flex bg-[var(--color-surface)] border border-[var(--color-card-border)] rounded-md overflow-hidden">
      {periods.map((period) => (
        <button
          key={period.id}
          className={`px-4 py-2 text-sm transition-colors flex items-center ${
            activePeriod === period.id
              ? "bg-[var(--color-primary)] text-white"
              : "hover:bg-[var(--color-accent-3)]"
          }`}
          onClick={() => handlePeriodClick(period.id)}
        >
          {period.icon}
          {period.label}
        </button>
      ))}
    </div>
  );
};

export default ReportFilters;
