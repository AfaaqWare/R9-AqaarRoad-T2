
import React from "react";
import { cn } from "@/lib/utils";

interface TextProps {
  as?: React.ElementType;
  size?: "xs" | "sm" | "base" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "disabled" | "success" | "error" | "white" | "main" |"gray" |"gold" |"blue";
  weight?: "regular" | "medium" | "bold" | "extrabold";
  align?: "left" | "center" | "right";
  className?: string;
  children: React.ReactNode;
}

const sizeStyles = {
  xs: "ds-text-xs",
  sm: "ds-text-sm",
  base: "ds-text-base",
  md: "ds-text-md",
  lg: "ds-text-lg",
  xl: "ds-text-xl",
};

const weightStyles = {
  regular: "ds-text-regular",
  medium: "ds-text-medium",
  bold: "ds-text-bold",
  extrabold: "ds-text-extrabold",
};

const colorStyles = {
  primary: "ds-text-primary",
  secondary: "ds-text-secondary",
  disabled: "ds-text-disabled",
  success: "ds-text-success",
  error: "ds-text-error",
  white: "text-white",
  main:"ds-text-primary-brand",
  gray:"ds-text-primary-500",
  gold:"ds-gold-icon",
  blue:"ds-text-primary-light"
};

export default function Text({
  as: Component = "p",
  size = "md",
  color = "primary",
  weight = "regular",
  align,
  className,
  children,
}: TextProps) {
  return (
    <Component
      className={cn(
        sizeStyles[size],
        weightStyles[weight],
        colorStyles[color],
        align && `text-${align}`,
        className
      )}
    >
      {children}
    </Component>
  );
}
