import { SaleItemsDataType } from "@/types";

interface FormButtonsProps {
  onAddProduct: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  selectedItems: SaleItemsDataType[];
}

const FormButtons = ({ onAddProduct, onSubmit, isSubmitting, selectedItems }: FormButtonsProps) => (
  <div className="flex gap-4 pt-4">
    <button
      onClick={onAddProduct}
      className="bg-secondary-light hover:bg-secondary-light/90 w-full rounded-xl px-6 py-2.5 font-medium text-white transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
      disabled={isSubmitting}
    >
      {selectedItems.length ? "دیگه چی؟" : "چی میخواد؟"}
    </button>
    <button
      onClick={onSubmit}
      className="bg-primary hover:bg-primary/90 w-full rounded-xl px-6 py-2.5 font-medium text-white transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
      disabled={isSubmitting}
    >
      {isSubmitting ? "صبر کن..." : "تامام؟"}
    </button>
  </div>
);

export default FormButtons;
