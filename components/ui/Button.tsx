"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/40 disabled:cursor-not-allowed select-none active:scale-[0.98]";

  const variants = {
    // Primary: High-contrast rich gradient, crisp white text, and top border highlight
    primary:
      "bg-gradient-to-b from-violet-500 to-violet-600 hover:from-violet-400 hover:to-violet-500 text-white font-bold shadow-md shadow-violet-950/50 border-t border-violet-300/30 border-b border-violet-700/50 hover:shadow-violet-500/25 disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-500 disabled:border-zinc-800 disabled:shadow-none",
    secondary:
      "bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 hover:border-zinc-700 shadow-xs disabled:bg-zinc-900 disabled:text-zinc-600",
    ghost:
      "bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-800/60",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3.5 text-sm",
  };

  return (
    <button
      disabled={disabled}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}