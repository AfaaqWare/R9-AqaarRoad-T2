import type { LucideIcon } from 'lucide-react';

type Props = { icon: LucideIcon; label: string; value: string; className?: string };

export default function InfoItem({ icon: Icon, label, value, className = '' }: Props) {
  return (
    <div className={`flex items-center gap-4 border-line p-3 pr-5 ${className}`}>
      <Icon size={24} strokeWidth={1.5} aria-hidden className="shrink-0 text-blue-dark" />
      <div className="min-w-0">
        <p className="text-base text-field-text">{label}</p>
        <p className="mt-1 text-base font-medium break-words"><bdi>{value}</bdi></p>
      </div>
    </div>
  );
}