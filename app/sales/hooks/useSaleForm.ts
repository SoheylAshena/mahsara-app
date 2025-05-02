import { supabase } from "@/lib/supabaseClient";
import { useState, useCallback } from "react";

interface Product {
  id: string;
  type: string;
  design: string;
  color: string;
  stock: number;
}

interface SaleItem {
  product_id: string;
  quantity: number;
  paid: boolean;
}

interface ValidationError {
  type: "VALIDATION" | "SERVER";
  message: string;
}

const useSaleForm = (products: Product[]) => {
  const [customerName, setCustomerName] = useState("");
  const [selectedItems, setSelectedItems] = useState<SaleItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ValidationError | null>(null);

  // Calculate remaining quantities for each product using useCallback for memoization
  const remainingQuantities = useCallback(() => {
    return new Map(
      products.map((product) => [
        product.id,
        product.stock -
          selectedItems
            .filter((item) => item.product_id === product.id)
            .reduce((sum, item) => sum + item.quantity, 0),
      ])
    );
  }, [products, selectedItems]);

  const addProduct = useCallback(() => {
    setError(null);
    setSelectedItems((prev) => [
      ...prev,
      { product_id: "", quantity: 0, paid: true },
    ]);
  }, []);

  const validateForm = useCallback(() => {
    if (!customerName.trim()) {
      setError({ type: "VALIDATION", message: "اسمشم بزن خب..." });
      return false;
    }

    if (selectedItems.length === 0) {
      setError({ type: "VALIDATION", message: "چیزی انتخاب نکردی که!" });
      return false;
    }

    const isValid = selectedItems.every((item) => {
      if (!item.product_id) {
        setError({ type: "VALIDATION", message: "جنس رو انتخاب کن" });
        return false;
      }

      if (item.quantity <= 0) {
        setError({ type: "VALIDATION", message: "یه عددی بزن" });
        return false;
      }

      const remaining = remainingQuantities().get(item.product_id);
      const product = products.find((p) => p.id === item.product_id);

      if (remaining !== null && remaining !== undefined && remaining >= 0) {
        return true;
      } else {
        setError({
          type: "VALIDATION",
          message: `${product?.type} طرح ${product?.design} ${product?.color} فقط ${product?.stock} تا داریم!`,
        });
        return false;
      }
    });

    return isValid;
  }, [customerName, products, remainingQuantities, selectedItems]);

  const handleSubmit = useCallback(async () => {
    setError(null);
    if (!validateForm()) return;

    try {
      setIsSubmitting(true);
      const { error: supabaseError } = await supabase.rpc(
        "create_sale_with_items",
        {
          customer_name: customerName,
          items: selectedItems,
        }
      );

      if (supabaseError) {
        setError({
          type: "SERVER",
          message: "خطا در ذخیره فروش",
        });
        console.error("Sale creation error:", supabaseError);
        return;
      }

      // Reset form on success
      setCustomerName("");
      setSelectedItems([]);
    } catch (err) {
      setError({
        type: "SERVER",
        message: "خطا در ارتباط با سرور",
      });
      console.error("Unexpected error:", err);
    } finally {
      setIsSubmitting(false);
    }
  }, [customerName, selectedItems, validateForm]);

  return {
    customerName,
    setCustomerName,
    selectedItems,
    setSelectedItems,
    remainingQuantities: remainingQuantities(),
    addProduct,
    handleSubmit,
    isSubmitting,
    error,
    setError,
  };
};

export default useSaleForm;
