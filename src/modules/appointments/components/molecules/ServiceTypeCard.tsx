"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceTypeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export default function ServiceTypeCard({
  icon: Icon,
  title,
  description,
  selected,
  onSelect,
}: ServiceTypeCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "group flex w-full cursor-pointer flex-col items-center rounded-2xl border bg-[var(--gold-light)] px-5 py-6 text-center transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]",
        selected
          ? "border-[var(--gold-normal)] shadow-md ring-2 ring-[var(--gold-normal)]/30"
          : "border-[var(--gold-normal)]/35 hover:border-[var(--gold-normal)]/70 hover:shadow-sm"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-12 items-center justify-center rounded-full transition-colors",
          selected
            ? "bg-[var(--gold-normal)]/20 text-[var(--gold-dark)]"
            : "bg-[var(--blue-light)] text-[var(--blue-dark)] group-hover:bg-[var(--gold-normal)]/15"
        )}
      >
        <Icon className="size-5" />
      </span>

      <span className="ds-text-blue-dark mt-4 text-base font-bold">
        {title}
      </span>

      <span className="ds-text-secondary mt-1.5 text-xs leading-relaxed sm:text-sm">
        {description}
      </span>
    </button>
  );
}
