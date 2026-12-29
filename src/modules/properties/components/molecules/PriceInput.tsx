type Props = {
  label: string;
  currency: string;
  value: string;
  onChange: (digits: string) => void;
  error?: string;
};
export default function PriceInput({ label, currency, value, onChange, error }: Props) {
  const formatted = value ? Number(value).toLocaleString('en-US') : '';

  return (
    <div>
      <label htmlFor="price" className="mb-3 block text-sm font-bold">{label}</label>
      <div className="flex h-[3.2rem] items-center gap-3 rounded-md border border-gold bg-panel px-4 focus-within:ring-1 focus-within:ring-focus">
        <input
          id="price"
          placeholder="e.g. 2,500,000"
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          value={formatted}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12))}
          aria-invalid={!!error}
          aria-describedby={error ? 'price-error' : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-left text-sm outline-none rtl:text-right"
        />
        <span className="text-sm text-field-text">{currency}</span>
      </div>
      {error && <p id="price-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}