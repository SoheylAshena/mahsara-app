interface MetricCardProps {
  title: string;
  value: number;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  trendDirection?: "positive" | "negative";
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value }) => {
  return (
    <div className="card rounded-md p-6">
      <div className="mb-4 flex items-start justify-between">
        <div className="text-text-light text-sm">{title}</div>
      </div>
      <div className="mb-2 text-2xl font-semibold">{value.toLocaleString("fa-IR")}</div>
    </div>
  );
};

export default MetricCard;
