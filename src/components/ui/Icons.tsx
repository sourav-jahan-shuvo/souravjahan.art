import React from "react";

export function ArrowIcon({
  direction = "right",
  className = "h-5 w-5",
}: {
  direction?: "left" | "right" | "up" | "down";
  className?: string;
}) {
  const rotation =
    direction === "left"
      ? "rotate-180"
      : direction === "up"
        ? "-rotate-90"
        : direction === "down"
          ? "rotate-90"
          : "";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} ${rotation} transition-transform`}
      fill="none"
    >
      <path
        d="M5 12h14M14 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ open = false }: { open?: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-4 w-4">
      <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
      <span
        className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${
          open ? "rotate-90 opacity-0" : ""
        }`}
      />
    </span>
  );
}
