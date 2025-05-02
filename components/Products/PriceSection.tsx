const PriceSection = ({ stock, price }: { stock: number; price: number }) => (
  <div className="space-y-2">
    <p className="text-text-light text-lg flex items-center gap-2">
      <span className="font-semibold text-text">
        {stock.toLocaleString("fa-IR")} تا داریم
      </span>
    </p>
    <p className="text-2xl md:text-3xl font-bold text-primary">
      {price.toLocaleString("fa-IR")}
      <span className="mr-2 text-base font-normal text-text-light">تومان</span>
    </p>
  </div>
);

export default PriceSection;
