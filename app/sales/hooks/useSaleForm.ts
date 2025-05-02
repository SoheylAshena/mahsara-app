/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "@/lib/supabaseClient";
import { useState } from "react";

const useSaleForm = (products: any[]) => {
  const [customerName, setCustomerName] = useState("");
  const [selectedItems, setSelectedItems] = useState<
    { product_id: string; quantity: number; paid: boolean }[]
  >([]);

  // Calculate remaining quantities for each product
  const remainingQuantities = new Map(
    products.map((product) => [
      product.id,
      product.stock -
        selectedItems
          .filter((item) => item.product_id === product.id)
          .reduce((sum, item) => sum + item.quantity, 0),
    ])
  );

  const addProduct = () =>
    setSelectedItems([
      ...selectedItems,
      { product_id: "", quantity: 0, paid: true },
    ]);

  const handleSubmit = async () => {
    // Validate before submitting
    const isValid = selectedItems.every((item) => {
      if (!item.product_id) {
        alert("جنس رو انتخاب کن");
        return false;
      }

      if (item.quantity <= 0) {
        alert("یه عددی بزن");
        return;
      }

      const remaining = remainingQuantities.get(item.product_id);
      const product = products.find((p) => p.id === item.product_id);

      if (remaining !== null && remaining !== undefined && remaining >= 0) {
        return true;
      } else {
        alert(
          `${product?.type} طرح ${product?.design} ${product?.color} فقط ${product?.stock} تا داریم!`
        );
        return false;
      }
    });

    if (!customerName.trim()) {
      alert("اسمشم بزن خب...");
      return;
    }

    if (selectedItems.length === 0) {
      alert("چیزی انتخاب نکردی که!");
      return;
    }

    if (!isValid) {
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
