import { cn } from "@/lib/utils";

interface TitleProps {
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg" ;
  center?: boolean;
  variant?: "primary" | "secondary" | "white" | "blue";
  className?: string;
}

export default function Title({
  children,
  size = "md",
  center = false,
  variant = "primary",
  className = "",
}: TitleProps) {
  const sizes = {
    sm: "text-sm md:text-base lg:text-md",
    md: "text-base md:text-md lg:text-lg",
    lg: "text-lg md:text-xl lg:text-xl",
  };

  const variants = {
    primary: "ds-text-blue-dark",
    secondary: "ds-text-gold-dark",
    white: "ds-text-panel",
    blue:"ds-text-blue-dark"
  };
  return (
    <h2
      className={cn(
        sizes[size],
        variants[variant],
        center ? "text-center" : "",
        className,
        
      )}
    >
      {children}
    </h2>
  );
}
