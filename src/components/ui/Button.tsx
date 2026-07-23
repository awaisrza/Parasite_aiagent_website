import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
};

const variants = {
  primary:
    "bg-accent text-white hover:bg-[#527eff] hover:-translate-y-px active:translate-y-0 shadow-[0_1px_0_rgba(255,255,255,0.16)_inset,0_10px_28px_rgba(59,108,255,0.3)] hover:shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_14px_32px_rgba(59,108,255,0.38)]",
  secondary:
    "border border-border-strong bg-white/[0.03] text-foreground hover:bg-white/[0.07] hover:border-foreground/25 hover:-translate-y-px active:translate-y-0",
  ghost: "text-muted hover:text-foreground",
};

export function Button({
  href = "#demo",
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium tracking-tight transition-all duration-200 ${variants[variant]} ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
