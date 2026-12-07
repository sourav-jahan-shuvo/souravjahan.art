import React from "react";
import type { LeadershipItem } from "../types/portfolio";
import { SectionLabel } from "./ui/SectionLabel";

interface LeadershipSectionProps {
  leadership: LeadershipItem[];
}

export function LeadershipSection({ leadership }: LeadershipSectionProps) {
  return (
    <section id="leadership" className="border-t border-white/10 bg-[#121210] py-14 md:py-20">
      <div className="page-shell grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-14">
        <SectionLabel number="07">Leadership</SectionLabel>

        <div>
          {leadership.map((item) => (
            <div
              key={`${item.role}-${item.organization}`}
              className="grid gap-3 border-t border-white/15 py-5 sm:grid-cols-[1fr_1.2fr_auto] sm:items-center"
            >
              <h3 className="font-display text-2xl text-paper">{item.role}</h3>
              <p className="text-sm text-paper/55">{item.organization}</p>
              <span className="tag w-fit">{item.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
