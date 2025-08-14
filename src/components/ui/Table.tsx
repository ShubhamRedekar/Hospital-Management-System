import React from "react";

export function Table({ children }: { children: React.ReactNode }) {
  return <table className="min-w-full border-separate border-spacing-0">{children}</table>;
}

export function THead({ children }: { children: React.ReactNode }) {
  return <thead className="[&_th]:text-left [&_th]:text-sm [&_th]:text-black/60">{children}</thead>;
}

export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TR({ children }: { children: React.ReactNode }) {
  return <tr className="[&_td]:border-t [&_td]:border-black/10">{children}</tr>;
}

export function TH({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <th className={`p-3 ${className}`}>{children}</th>;
}

export function TD({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`p-3 ${className}`}>{children}</td>;
}


