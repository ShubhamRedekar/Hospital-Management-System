import React from "react";

export default function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-sm hover:shadow-lg hover:border-white/20 transition-all ${className}`}>{children}</div>
  );
}

export function CardHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="p-5 border-b border-white/10">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      {description && <p className="text-sm text-white/70 mt-1">{description}</p>}
    </div>
  );
}

export function CardBody({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-5 text-white ${className}`}>{children}</div>;
}


