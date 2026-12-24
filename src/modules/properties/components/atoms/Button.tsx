type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" };

const variants = {
  primary: "flex-1 bg-primary font-bold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-60",
  outline: "border border-primary/50 px-4 text-sm text-foreground hover:bg-accent",
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  return <button {...props} className={`h-11 rounded-lg ${variants[variant]} ${className}`} />;
}
