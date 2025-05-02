import { Product } from "@/types";
import Image from "next/image";

const ProductImage = ({ image }: { image: Product["image"] }) => (
  <div className="relative w-full">
    <div className="relative aspect-square overflow-hidden rounded-lg">
      <Image
        src={image || "/placeholder-product.jpg"}
        alt="product image"
        fill
        className="object-cover transform group-hover:scale-105 transition-transform duration-500 rounded-lg"
        sizes="500, 500"
      />
    </div>
  </div>
);

export default ProductImage;
