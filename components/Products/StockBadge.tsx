const StockBadge = ({ stock }: { stock: number }) =>
  stock < 5 && (
    <span className="absolute top-2 right-2 bg-red-500/90 text-white px-3 py-1 rounded-full text-sm">
      {stock.toLocaleString("fa-IR")}
    </span>
  );

export default StockBadge;
