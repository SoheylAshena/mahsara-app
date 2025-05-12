import React from "react";
import {
  FaMoneyBillWave,
  FaChartLine,
  FaShoppingCart,
  FaCheckCircle,
} from "react-icons/fa";

interface RevenueCardProps {
  title: string;
  value: string | number;
  icon: string;
  context?: string;
}

const RevenueCard: React.FC<RevenueCardProps> = ({
  title,
  value,
  icon,
  context,
}) => {
  const getIcon = () => {
    switch (icon) {
      case "🛒":
        return <FaShoppingCart size={18} />;
      case "💰":
        return <FaMoneyBillWave size={18} />;
      case "📊":
        return <FaChartLine size={18} />;
      case "✅":
        return <FaCheckCircle size={18} />;
      default:
        return <FaChartLine size={18} />;
    }
  };

  return (
    <div className="card bg-[var(--color-surface)] p-6 rounded-md">
      <div className="flex justify-between items-start mb-3">
        <div className="text-sm font-medium text-[var(--color-text-light)]">
          {title}
        </div>
        <div className="text-[var(--color-primary)] p-2 bg-[var(--color-accent-1)] rounded-md">
          {getIcon()}
        </div>
      </div>
      <div className="text-2xl font-semibold mb-1">{value}</div>
      {context && (
        <div className="text-xs text-[var(--color-text-light)]">{context}</div>
      )}
    </div>
  );
};

export default RevenueCard;
