/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "@/lib/supabaseClient";
import { useMemo, useState } from "react";

const useSaleForm = (products: any[]) => {
  const [customerName, setCustomerName] = useState("");
  const [selectedItems, setSelectedItems] = useState<
    { product_id: string; quantity: number; paid: boolean }[]
  >([]);

  // Calculate remaining quantities based on selected items
  const remainingQuantities = useMemo(() => {
    const quantities = new Map<string, number>(
      products.map((p) => [p.id, p.stock])
    );

    selectedItems.forEach((item) => {
      if (item.product_id) {
        const current = quantities.get(item.product_id) ?? 0;
        quantities.set(item.product_id, Number(current) - item.quantity);
      }
    });

    return quantities;
  }, [products, selectedItems]);

  const addProduct = () =>
    setSelectedItems([
      ...selectedItems,
      { product_id: "", quantity: 1, paid: true },
    ]);

  const handleSubmit = async () => {
    // Validate quantities before submitting
    const isValid = selectedItems.every((item) => {
      const remaining = remainingQuantities.get(item.product_id);
      return (
        remaining !== null && remaining !== undefined && Number(remaining) >= 0
      );
    });

    if (!isValid) {
      console.log("مقدار انتخاب شده بیشتر از موجودی است");
      return;
    }

    const { error } = await supabase.rpc("create_sale_with_items", {
      customer_name: customerName,
      items: selectedItems,
    });

    if (error) console.log("خطا در ذخیره فروش");
    else {
      console.log("فروش ثبت شد");
      setCustomerName("");
      setSelectedItems([]);
    }
  };

  return {
    customerName,
    setCustomerName,
    selectedItems,
    setSelectedItems,
    remainingQuantities,
    addProduct,
    handleSubmit,
  };
};

export default useSaleForm;
