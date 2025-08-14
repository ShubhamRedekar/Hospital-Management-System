"use client";
import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
};

export default function Input({ label, hint, className = "", ...props }: InputProps) {
  return (
    <label className="block">
      {label && <span className="block text-sm mb-1 text-black/80">{label}</span>}
      <input
        className={`w-full rounded-lg border border-black/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/20 ${className}`}
        {...props}
      />
      {hint && <span className="mt-1 block text-xs text-black/60">{hint}</span>}
    </label>
  );
}


