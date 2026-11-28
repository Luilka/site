import { cn } from "@/shared/utils/cn.util.ts";
import type { ButtonProps, ButtonVariant } from "@/shared/types";

const SOLID = "pill-shape gap-[10px] border-0 py-[14px] px-[22px] text-[length:14px] font-medium";
const OUTLINE_BASE = "pill-shape gap-[8px] border py-[8px] px-[18px] text-(length:--text-sm) font-medium";
const OUTLINE = `${OUTLINE_BASE} border-text bg-paper`;

const VARIANTS: Record<ButtonVariant, string> = {
  primary: `${SOLID} bg-gray text-text`,
  outline: OUTLINE,
  dark: `${SOLID} bg-[var(--night)] text-paper hover:bg-accent`,
  accent: `${SOLID} bg-accent text-paper hover:bg-night`,
  light: `${SOLID} bg-paper text-text`,
  ghost: `${OUTLINE_BASE} border-paper/40 bg-transparent text-paper hover:bg-paper/10`,
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn("cursor-pointer", VARIANTS[variant], className);
}

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
