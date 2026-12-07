"use client";

import Image from "next/image";
import React, { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  label: string;
  fill?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = "",
  label,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#22221f]">
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#4b4030,transparent_45%),linear-gradient(145deg,#26241f,#11110f)] p-8 text-center pointer-events-none">
        <div>
          <span className="font-display text-6xl text-gold/40">{label.slice(0, 1)}</span>
          <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-paper/35">
            {label}
          </p>
        </div>
      </div>
      {!failed && (
        <Image
          fill
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover transition duration-300 ${className}`}
        />
      )}
    </div>
  );
}
