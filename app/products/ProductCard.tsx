import Image from "next/image";
import React from "react";
import { toPersianNumbers } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ProductCard = ({ product }: any) => {
  return (
    <div className="group w-full transition-all duration-300 hover:translate-y-[-4px]">
      <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 bg-surface/95  p-4 md:p-6 rounded-xl shadow-lg shadow-primary/5  border-primary/10  transition-all duration-300">
        <div className="relative w-full ">
          <div className="relative aspect-square  overflow-hidden rounded-lg">
            <Image
              src={product.image || "/placeholder-product.jpg"}
              alt="product image"
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-500 rounded-lg"
              sizes="500, 500"
            />
          </div>
          {product.stock < 5 && (
            <span className="absolute top-2 right-2 bg-red-500/90 text-white px-3 py-1 rounded-full text-sm ">
              {toPersianNumbers(product.stock)}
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
                <span className="font-semibold text-text">
                  {toPersianNumbers(product.stock)} تا داریم
                </span>
              </p>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                {toPersianNumbers(product.price)}
                <span className="mr-2 text-base font-normal text-text-light">
                  تومان
                </span>
              </p>
            </div>

            <button className="w-full md:w-auto btn-primary py-3 md:py-4 px-6 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-200 focus:ring-4 focus:ring-primary/20 focus:outline-none transform  active:scale-[0.98] text-lg font-medium">
              اینجوری نیست؟
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
