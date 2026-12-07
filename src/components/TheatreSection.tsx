import React from "react";
import type { TheatreExperience, Production } from "../types/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { TheatreCard } from "./TheatreCard";

interface TheatreSectionProps {
  theatreExperience: TheatreExperience;
}

export function TheatreSection({ theatreExperience }: TheatreSectionProps) {
  return (
    <section id="theatre" className="scroll-mt-20 py-14 md:py-20 lg:py-24">
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_2.15fr] lg:gap-12">
          <div>
            <SectionLabel number="03">Theatre & acting</SectionLabel>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/55">
              {theatreExperience.subtitle}
            </p>
          </div>

          <div>
            <p className="eyebrow">{theatreExperience.eyebrow}</p>
            <h2 className="experience-title">
              Theatre <span>Experience</span>
            </h2>

            {/* 4 Stat Boxes */}
            <div className="mt-8 grid grid-cols-2 border-l border-t border-white/15 lg:mt-10 lg:grid-cols-4">
              {theatreExperience.stats.map((stat) => (
                <div key={stat.label} className="border-b border-r border-white/15 p-4 md:p-5">
                  <p className="font-display text-3xl text-gold md:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-[10px] uppercase leading-4 tracking-[0.16em] text-paper/45">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Productions Accordion List */}
        <div className="mt-12 lg:mt-16">
          {theatreExperience.productions.map((production, index) => (
            <TheatreCard
              key={production.id}
              production={production as Production}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
