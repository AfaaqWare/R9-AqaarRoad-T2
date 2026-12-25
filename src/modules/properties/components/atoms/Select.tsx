import { cn } from "cn";
import { fieldStyles } from "./field-styles";

export interface Option {
  value: string | number;
  label: string;
}
type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: Option[];
  placeholder?: string;
};

export default function Select({ options, placeholder, className, ...selectProps }: Props) {
  return (
    <select
      {...selectProps}
      className={cn(
        fieldStyles,
        "focus-visible:ring-ring h-8 focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
