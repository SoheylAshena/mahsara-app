import Image from "next/image";
import React from "react";
import { toPersianNumbers } from "@/lib/utils";

interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  stock: number;
  type: string;
  design: string;
  color: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div
      key={product.id}
      className="group w-full transition-all duration-300 hover:translate-y-[-4px]"
    >
      <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 bg-surface/95 backdrop-blur-sm p-4 md:p-6 rounded-xl shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 border border-primary/10 hover:border-primary/30 transition-all duration-300">
        <div className="relative w-full md:w-auto">
          <div className="relative aspect-square md:w-48 md:h-48 overflow-hidden rounded-lg">
            <Image
              src={product.image || "/placeholder-product.jpg"}
              alt={product.name}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-500 rounded-lg"
              sizes="(max-width: 768px) 100vw, 384px"
            />
          </div>
          {product.stock < 5 && (
            <span className="absolute top-2 right-2 bg-red-500/90 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              {toPersianNumbers(product.stock)} باقیمانده
            </span>
          )}
        </div>

        <div className="flex-1 w-full space-y-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-text group-hover:text-primary transition-colors duration-200">
              {`${product.type} طرح ${product.design}`}
            </h3>
            <p className="text-primary/80 mt-1 text-lg">{product.color}</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-text-light text-lg flex items-center gap-2">
                <span className="inline-block">موجودی:</span>
                <span className="font-semibold text-text">
                  {toPersianNumbers(product.stock)} عدد
                </span>
              </p>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                {toPersianNumbers(product.price)}
                <span className="mr-2 text-base font-normal text-text-light">
                  تومان
                </span>
              </p>
            </div>

            <button className="w-full md:w-auto btn-primary py-3 md:py-4 px-6 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-200 focus:ring-4 focus:ring-primary/20 focus:outline-none transform hover:scale-[1.02] active:scale-[0.98] text-lg font-medium">
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
