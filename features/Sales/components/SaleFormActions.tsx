import React from "react";

interface SaleFormActionsProps {
  onClose: () => void;
  onSubmitForm: () => void;
  isSubmitting: boolean;
}

const SaleFormActions: React.FC<SaleFormActionsProps> = ({
  onClose,
  onSubmitForm,
  isSubmitting,
}) => {
  return (
    <div className="flex justify-between border-t border-gray-200 pt-8 transition-all duration-300">
      <button
        onClick={onClose}
        disabled={isSubmitting}
        className="rounded-xl border border-gray-300 bg-gray-100 px-6 py-3 font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
      >
        انصراف
      </button>

      <button
        onClick={onSubmitForm}
        disabled={isSubmitting}
        className="rounded-xl border border-blue-700 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-medium text-white shadow-md transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg disabled:cursor-not-allowed disabled:from-blue-500 disabled:to-indigo-500 disabled:opacity-70 disabled:shadow-none"
      >
        {isSubmitting ? (
          <div className="flex items-center">
            <svg
              className="mr-2 -ml-1 h-4 w-4 animate-spin text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            در حال ثبت...
          </div>
        ) : (
          "ثبت فروش"
        )}
      </button>
    </div>
  );
};

export default SaleFormActions;
