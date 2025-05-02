import { Product } from "@/types";

const ProductInfo = ({
  type,
  design,
  color,
}: Pick<Product, "type" | "design" | "color">) => (
  <div>
    <h3 className="text-xl md:text-2xl font-bold text-text group-hover:text-primary transition-colors duration-200">
      {`${type} طرح ${design}`}
    </h3>
    <p className="text-primary/80 mt-1 text-lg">{color}</p>
  </div>
);

export default ProductInfo;
