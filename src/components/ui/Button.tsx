"use client";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-black hover:opacity-90 disabled:opacity-60",
  secondary:
    "border border-white/15 text-white hover:bg-white/10 disabled:opacity-60",
  ghost:
    "text-white hover:bg-white/10 disabled:opacity-60",
  danger:
    "bg-red-600 text-white hover:opacity-90 disabled:opacity-60",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-md",
  md: "h-10 px-4 text-sm rounded-md",
  lg: "h-12 px-6 text-base rounded-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${sizeClasses[size]} ${variantClasses[variant]} ${
        fullWidth ? "w-full" : ""
      } inline-flex items-center justify-center transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}


