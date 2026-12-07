import React, { type ReactNode } from "react";

interface SectionLabelProps {
  number: string;
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ number, children, className = "" }: SectionLabelProps) {
  return (
    <div className={`section-label ${className}`}>
      <span>{number}</span>
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  );
}
