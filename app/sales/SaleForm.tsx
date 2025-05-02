// components/SaleForm.tsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function SaleForm() {
  const [products, setProducts] = useState<any[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [selectedItems, setSelectedItems] = useState<
    { product_id: string; quantity: number; paid: boolean }[]
  >([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (!error) setProducts(data);
    };
    fetchProducts();
  }, []);

  const addProduct = () =>
    setSelectedItems([
      ...selectedItems,
      { product_id: "", quantity: 1, paid: true },
    ]);

  const handleSubmit = async () => {
    const { data, error } = await supabase.rpc("create_sale_with_items", {
      customer_name: customerName,
      items: selectedItems,
    });

    if (error) alert("خطا در ذخیره فروش");
    else {
      alert("فروش ثبت شد");
      setCustomerName("");
      setSelectedItems([]);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-8">
      <h2 className="text-lg font-semibold mb-4">افزودن فروش جدید</h2>
      <input
        type="text"
        placeholder="نام مشتری"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      {selectedItems.map((item, index) => (
        <div key={index} className="mb-3 flex gap-2 items-center">
          <select
            value={item.product_id}
            onChange={(e) =>
              setSelectedItems((prev) =>
                prev.map((p, i) =>
                  i === index ? { ...p, product_id: e.target.value } : p
                )
              )
            }
            className="border p-2 rounded w-1/2"
          >
            <option value="">انتخاب محصول</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} - {product.stock} موجود
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="تعداد"
            value={item.quantity}
            onChange={(e) =>
              setSelectedItems((prev) =>
                prev.map((p, i) =>
                  i === index ? { ...p, quantity: Number(e.target.value) } : p
                )
              )
            }
            className="border p-2 rounded w-20"
          />

          <input
            type="checkbox"
            checked={item.paid}
            onChange={(e) =>
              setSelectedItems((prev) =>
                prev.map((p, i) =>
                  i === index ? { ...p, paid: e.target.checked } : p
                )
              )
            }
          />
        </div>
      ))}

      <div className="flex gap-2 mt-4">
        <button
          onClick={addProduct}
          className="bg-secondary text-white px-4 py-2 rounded"
        >
          افزودن محصول
        </button>
        <button
          onClick={handleSubmit}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          ثبت فروش
        </button>
      </div>
    </div>
  );
}
