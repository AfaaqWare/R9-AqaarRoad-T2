import type { ButtonHTMLAttributes } from 'react';

export default function AuthButton({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`focus-ring flex h-[58px] w-full cursor-pointer items-center justify-center rounded-lg bg-secondary text-md font-bold text-blue-light transition-colors hover:bg-secondary/90 active:bg-secondary-hover ${className}`}
      {...props}
    />
  );
}