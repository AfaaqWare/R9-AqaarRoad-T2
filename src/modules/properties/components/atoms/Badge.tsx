export default function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`rounded-full bg-secondary/90 px-3 py-1 text-xs font-semibold text-secondary-foreground ${className}`}>
      {children}
    </span>
  );
}
