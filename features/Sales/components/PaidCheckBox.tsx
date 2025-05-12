interface IPaidCheckbox {
  checked: boolean;
  disabled: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PaidCheckbox = ({ checked, disabled, onChange }: IPaidCheckbox) => (
  <div className="w-full">
    <label
      className="flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      aria-disabled={disabled}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 rounded border-2 border-[var(--color-accent-1)] text-[var(--color-primary)] focus:ring-[var(--color-primary)] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={disabled}
      />
      <span className="text-sm font-medium text-[var(--color-text-light)]">
        پولشو داد؟
      </span>
    </label>
  </div>
);

export default PaidCheckbox;
