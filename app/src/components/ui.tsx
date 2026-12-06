import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ButtonHTMLAttributes, HTMLAttributes } from "react";

export function cn(...values: ClassValue[]) { return twMerge(clsx(values)); }

const buttonStyles = cva("inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
  variants: { variant: { default: "bg-campus text-white hover:bg-campus-dark focus-visible:ring-campus", outline: "border border-line bg-white text-ink hover:bg-cream focus-visible:ring-campus", ghost: "text-ink hover:bg-cream focus-visible:ring-campus", destructive: "bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-700" } },
  defaultVariants: { variant: "default" },
});
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles> & { asChild?: boolean };
export function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonStyles({ variant }), className)} {...props} />;
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-3xl border border-line bg-white p-6 shadow-card", className)} {...props} />;
}

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-bold", className)} {...props} />;
}
