import { Product } from "@/types";
import ActionButton from "./ActionButton";
import PriceSection from "./PriceSection";
import ProductInfo from "./ProductInfo";
import ProductImage from "./ProducImage";
import StockBadge from "./StockBadge";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="group w-full transition-all duration-300 hover:translate-y-[-4px]">
      <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 bg-surface/95 p-4 md:p-6 rounded-xl shadow-lg shadow-primary/5 border-primary/10 transition-all duration-300">
        <div className="relative w-full">
          <ProductImage image={product.image} />
          <StockBadge stock={product.stock} />
        </div>

        <div className="flex-1 w-full space-y-4">
          <ProductInfo
            type={product.type}
            design={product.design}
            color={product.color}
          />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <PriceSection stock={product.stock} price={product.price} />
            <ActionButton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
