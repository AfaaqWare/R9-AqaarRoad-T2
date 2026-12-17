import type { LabelHTMLAttributes } from 'react';

export default function FieldLabel(props: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className="mb-5 block text-md font-medium" {...props} />;
}