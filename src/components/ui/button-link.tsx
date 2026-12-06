import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline";
  className?: string;
}

const variants = {
  primary: "bg-brand-primary text-brand-on-primary hover:bg-brand-primary-hover",

  outline: "border border-brand-primary text-brand-primary hover:bg-brand-surface",
};

export function ButtonLink({ children, href, variant = "primary", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`
        inline-flex min-h-12 items-center
        justify-center gap-2 px-6 py-3
        text-sm font-medium
        transition-colors duration-200
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </Link>
  );
}
