"use client";
import { BiLoaderAlt } from "react-icons/bi";

import { useEditModat } from "../hooks/useEditModat";

import { ProductsDataType } from "@/types";
import ServerError from "./ServerError";

interface ProductEditModalProps {
  product: ProductsDataType;
  closModal: () => void;
}

const ProductEditModal: React.FC<ProductEditModalProps> = ({ product, closModal }) => {
  const { stockValue, priceValue, setStockValue, setPriceValue, handleSave, isSaving, error } =
    useEditModat(product);

  const handleSaveClick = async () => {
    const result = await handleSave();
    if (result.success) {
      closModal();
    }
  };

  if (isSaving) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-surface flex h-32 w-32 items-center justify-center rounded-lg">
          <BiLoaderAlt size={40} className="text-primary animate-spin" />
        </div>
      </div>
    );
  }

  if (error) {
    return <ServerError error={error} closModal={closModal} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all">
      <div className="bg-surface w-full max-w-md rounded-lg p-6 shadow-xl transition-all duration-300">
        <h2 className="text-primary mb-4 text-xl font-bold">ویرایش محصول</h2>
        <div className="border-card-border mb-6 border-b pb-4">
          <p className="mb-2 text-lg font-medium">{product.name || product.type}</p>
          <p className="text-text-light">
            {product.design} {product.color && `- ${product.color}`}
          </p>
        </div>
        <div className="mb-5">
          <label htmlFor="price" className="text-text-dark mb-2 block text-sm font-medium">
            قیمت
          </label>
          <input
            type="number"
            id="price"
            value={priceValue}
            onChange={(e) => setPriceValue(Number(e.target.value))}
            className="border-card-border bg-surface text-text-dark focus:border-primary focus:ring-primary/20 w-full rounded-md border p-3 focus:ring-2 focus:outline-none"
          />
        </div>
        <div className="mb-7">
          <label htmlFor="stock" className="text-text-dark mb-2 block text-sm font-medium">
            موجودی
          </label>
          <input
            type="number"
            id="stock"
            value={stockValue}
            onChange={(e) => setStockValue(Number(e.target.value))}
            className="border-card-border bg-surface text-text-dark focus:border-primary focus:ring-primary/20 w-full rounded-md border p-3 focus:ring-2 focus:outline-none"
          />
        </div>
        <div className="flex justify-end space-x-3 space-x-reverse rtl:space-x-reverse">
          <button
            onClick={() => {
              closModal();
            }}
            className="border-card-border text-text-dark hover:bg-accent-3 rounded-md border px-5 py-2.5 font-medium transition-colors duration-150"
          >
            انصراف
          </button>
          <button
            onClick={handleSaveClick}
            className="bg-primary hover:bg-primary/90 rounded-md px-5 py-2.5 font-medium text-white shadow-sm transition-all duration-150 hover:shadow-md active:scale-98 active:transform"
          >
            ذخیره
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductEditModal;
