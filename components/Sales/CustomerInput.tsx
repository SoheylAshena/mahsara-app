interface CustomerInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
}

const CustomerInput = ({ value, onChange, disabled }: CustomerInputProps) => (
  <input
    type="text"
    placeholder="به کی؟"
    value={value}
    onChange={onChange}
    className="w-full p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-accent-1)] focus:border-[var(--color-primary)] transition-colors duration-200 outline-none placeholder:text-[var(--color-text-light)]"
    disabled={disabled}
  />
);

export default CustomerInput;
