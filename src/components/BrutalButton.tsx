import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "cyan" | "green" | "white";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-foreground text-background",
  cyan: "bg-[var(--cyan-neo)] text-foreground",
  green: "bg-[var(--green-neo)] text-foreground",
  white: "bg-background text-foreground",
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base md:text-lg",
};

const base =
  "inline-flex items-center justify-center gap-2 font-display uppercase tracking-wide brutal-border-thick brutal-shadow brutal-hover whitespace-nowrap";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

export function BrutalButton({
  variant = "primary",
  size = "md",
  children,
  className,
  ...rest
}: BaseProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

type LinkProps = BaseProps & {
  to: string;
  external?: boolean;
};

export function BrutalLink({
  variant = "primary",
  size = "md",
  children,
  className,
  to,
  external,
}: LinkProps) {
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);
  if (external) {
    return (
      <a href={to} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  );
}
