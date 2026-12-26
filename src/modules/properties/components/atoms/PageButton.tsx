import Link from "next/link";

const box = "grid size-10 place-items-center rounded-lg border border-border text-sm";

interface Props {
  href?: string; // no href = disabled
  active?: boolean;
  label?: string;
  children: React.ReactNode;
}

export default function PageButton({ href, active, label, children }: Props) {
  if (!href) return <span aria-disabled aria-label={label ?? (typeof children === "string" ? children : undefined)} className={`${box} opacity-40`}>{children}</span>;

  return (
    <Link href={href} aria-label={label} aria-current={active ? "page" : undefined}
      className={`${box} ${active ? "bg-primary font-bold text-primary-foreground" : "hover:bg-accent"}`}>
      {children}
    </Link>
  );
}
