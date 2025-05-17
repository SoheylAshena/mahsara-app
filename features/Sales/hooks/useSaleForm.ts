import { supabase } from "@/services/supabaseClient";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ProductsDataType, SaleItemsDataType, ValidationError } from "@/types";

const useSaleForm = (products: ProductsDataType[]) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [selectedItems, setSelectedItems] = useState<SaleItemsDataType[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ValidationError | null>(null);

  const showModal = searchParams.get("showSaleModal") === "true";

  const closeModal = () => {
    router.push("/sales");
  };

  // Calculate remaining quantities for each product
  const remainingQuantities = () => {
    return new Map(
      products.map((product) => [
        product.id,
        product.stock -
          selectedItems
            .filter((item) => item.product_id === product.id)
            .reduce((sum, item) => sum + item.quantity, 0),
      ]),
    );
  };

  const addProduct = () => {
    setError(null);
    setSelectedItems((prev) => [...prev, { product_id: "", quantity: 0, paid: true }]);
  };

  const validateForm = () => {
    console.log("Validating form...");

    // Validate customer name
    if (!customerName.trim()) {
      console.log("Customer name validation failed");
      setError({ type: "VALIDATION", message: "نام مشتری را وارد کنید" });
      return false;
    }

    // Validate items selection
    if (selectedItems.length === 0) {
      console.log("No items selected validation failed");
      setError({ type: "VALIDATION", message: "حداقل یک محصول انتخاب کنید" });
      return false;
    }

    // Validate each selected item
    for (const item of selectedItems) {
      if (!item.product_id) {
        console.log("Product ID validation failed");
        setError({ type: "VALIDATION", message: "محصولی انتخاب نشده است" });
        return false;
      }

      if (item.quantity <= 0) {
        console.log("Quantity validation failed");
        setError({ type: "VALIDATION", message: "تعداد محصول را وارد کنید" });
        return false;
      }

      const remaining = remainingQuantities().get(item.product_id);
      const product = products.find((p) => p.id === item.product_id);

      if (!(remaining !== null && remaining !== undefined && remaining >= 0)) {
        console.log("Stock validation failed");
        setError({
          type: "VALIDATION",
          message: `${product?.type} طرح ${product?.design} ${product?.color} فقط ${product?.stock} عدد موجود است.!`,
        });
        return false;
      }
    }

    console.log("Validation successful");
    return true;
  };

  const handleSubmit = async () => {
    console.log("Submit handler called", { customerName, selectedItems });

    // First validate the form
    const isValid = validateForm();
    console.log("Validation result:", isValid);

    if (!isValid) {
      console.log("Form validation failed, not proceeding with submission");
      // Error is already set in validateForm
      return;
    }

    // Clear previous errors before starting submission
    setError(null);

    try {
      setIsSubmitting(true);
      console.log("Calling supabase.rpc with:", {
        customer_name: customerName,
        items: selectedItems,
      });

      const { data, error: supabaseError } = await supabase.rpc("create_sale_with_items", {
        customer_name: customerName,
        items: selectedItems,
      });

      console.log("Supabase response:", { data, error: supabaseError });

      if (supabaseError) {
        console.error("Sale creation error:", supabaseError);
        setError({
          type: "SERVER",
          message: "خطا در ذخیره فروش",
        });
        return;
      }

      // Reset form on success
      setCustomerName("");
      setSelectedItems([]);

      // Close the modal and refresh the page to show new data
      router.push("/sales");
      router.refresh();
    } catch (err) {
      console.error("Unexpected error:", err);
      setError({
        type: "SERVER",
        message: "خطا در ارتباط با سرور",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
    showModal,
    closeModal,
  };
};

export default useSaleForm;
