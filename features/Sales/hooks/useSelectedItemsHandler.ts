import { SaleItemsDataType } from "@/types";

export const useSelectedItemsHandlers = (
  setSelectedItems: React.Dispatch<React.SetStateAction<SaleItemsDataType[]>>,
  index: number,
) => {
  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedItems((prev: SaleItemsDataType[]) =>
      prev.map((p, i) => (i === index ? { ...p, product_id: e.target.value } : p)),
    );
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, Number(e.target.value));
    setSelectedItems((prev: SaleItemsDataType[]) =>
      prev.map((p, i) => (i === index ? { ...p, quantity: value } : p)),
    );
  };

  const handlePaidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedItems((prev: SaleItemsDataType[]) =>
      prev.map((p, i) => (i === index ? { ...p, paid: e.target.checked } : p)),
    );
  };

  const handleRemove = () => {
    setSelectedItems((prev: SaleItemsDataType[]) => prev.filter((_, i) => i !== index));
  };

  return {
    handleProductChange,
    handleQuantityChange,
    handlePaidChange,
    handleRemove,
  };
};
