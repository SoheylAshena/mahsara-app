import React from "react";

interface SaleFormActionsProps {
  onClose: () => void;
  onSubmitForm: () => void;
  isSubmitting: boolean;
}

const SaleFormActions: React.FC<SaleFormActionsProps> = ({ onClose, onSubmitForm, isSubmitting }) => {
  return (
    <div className="border-card-border flex justify-between border-t pt-6">
      <button onClick={onClose} disabled={isSubmitting} className="btn-secondary">
        انصراف
      </button>

      <button onClick={onSubmitForm} disabled={isSubmitting} className="btn-primary">
        {isSubmitting ? "در حال ثبت..." : "ثبت فروش"}
      </button>
    </div>
  );
};

export default SaleFormActions;
