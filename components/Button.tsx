import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-pill px-6 font-sans text-base font-medium " +
  "transition-transform duration-150 ease-out active:scale-[0.97] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600 " +
  "disabled:pointer-events-none disabled:bg-cream-300 disabled:text-espresso-300";

const variants: Record<Variant, string> = {
  primary: "bg-terracotta-600 text-cream-50 hover:bg-terracotta-700",
  secondary:
    "border-[1.5px] border-espresso-900 text-espresso-900 hover:bg-espresso-100",
  ghost: "text-espresso-700 hover:underline underline-offset-4",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  className = "",
  href,
  children,
}: {
  variant?: Variant;
  className?: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
