import type { ButtonHTMLAttributes } from 'react';

const variants = {
  primary: 'bg-blue-dark text-blue-light hover:bg-blue-dark/90',
  outline: 'border border-gold bg-panel text-blue-dark hover:bg-tab-active hover:text-blue-light',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants };

export default function StepButton({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`focus-ring flex h-11 min-w-32 cursor-pointer items-center justify-center gap-2 rounded-md px-6 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}