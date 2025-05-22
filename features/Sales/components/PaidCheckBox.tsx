interface IPaidCheckbox {
  checked: boolean;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PaidCheckbox = ({ checked, disabled, onChange }: IPaidCheckbox) => (
  <div className="w-full">
    <label
      className="flex cursor-pointer items-center gap-2.5 disabled:cursor-not-allowed disabled:opacity-50"
      aria-disabled={disabled}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 rounded-md border-2 border-gray-300 text-blue-600 transition-all duration-200 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled}
      />
      <span className="text-sm font-medium text-gray-600">پرداخت شده؟</span>
    </label>
  </div>
);

export default PaidCheckbox;
