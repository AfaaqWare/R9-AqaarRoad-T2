import { cn } from "@/lib/utils";
import NextLink from "next/link";
import { ReactNode } from "react";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
    variant ?:"gold"
  target?: "_self" | "_blank";
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
};

export default function Link({
  href,
  children,
  target,
  replace,
  scroll,
  prefetch,
  className,
  variant="gold"
}: LinkProps) {
    const variants={
        gold:"ds-gold-icon"
    }
  return (
    <NextLink
      href={href}
      target={target}
      prefetch={prefetch}
      replace={replace}
      scroll={scroll}
      className={cn("  ", className,variants[variant])}
    >
      {children}
    </NextLink>
  );
}
