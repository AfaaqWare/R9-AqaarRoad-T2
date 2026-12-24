import { fieldStyles } from "./fieldStyles";

export interface Option {
  value: string | number;
  label: string;
}

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & { options: Option[]; placeholder?: string };

export default function Select({ options, placeholder, className = fieldStyles, ...props }: Props) {
  return (
    <select {...props} className={className}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
