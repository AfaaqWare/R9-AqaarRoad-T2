import { Check } from 'lucide-react';

type Props = { label: string; checked: boolean; onChange: (checked: boolean) => void };

export default function Checkbox({ label, checked, onChange }: Props) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-field-text">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="flex size-5 items-center justify-center rounded border border-line bg-field text-panel peer-checked:border-secondary peer-checked:bg-secondary peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-checked:[&>svg]:opacity-100">
        <Check size={14} aria-hidden className="opacity-0" />
      </span>
      {label}
    </label>
  );
}