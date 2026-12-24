import { fieldStyles } from "./fieldStyles";

export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={fieldStyles} />;
}
