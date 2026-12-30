import type { ButtonHTMLAttributes } from 'react';

const variants = {
    primary: 'bg-blue-dark text-white hover:bg-blue-dark/90',
    outline: 'border border-gold bg-white text-blue-dark hover:bg-primary/10',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants };

export default function ReviewButton({ variant = 'primary', className = '', ...props }: Props) {
    return (
        <button
            type="button"
            className={`focus-ring flex h-14 cursor-pointer items-center justify-center rounded-md px-8 text-md font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:h-16 ${variants[variant]} ${className}`}
            {...props}
        />
    );
}