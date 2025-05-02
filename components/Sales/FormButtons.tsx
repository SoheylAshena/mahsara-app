import { SaleItem } from "@/types";

interface FormButtonsProps {
  onAddProduct: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  selectedItems: SaleItem[];
}

const FormButtons = ({
  onAddProduct,
  onSubmit,
  isSubmitting,
  selectedItems,
}: FormButtonsProps) => (
  <div className="flex gap-4 pt-4">
    <button
      onClick={onAddProduct}
      className="px-6 py-2.5 rounded-xl w-full bg-secondary-light text-white font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-light/90"
      disabled={isSubmitting}
    >
      {selectedItems.length ? "دیگه چی؟" : "چی میخواد؟"}
    </button>
    <button
      onClick={onSubmit}
      className="px-6 py-2.5 w-full rounded-xl bg-primary text-white font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90"
      disabled={isSubmitting}
    >
      {isSubmitting ? "صبر کن..." : "تامام؟"}
    </button>
  </div>
);

export default FormButtons;
