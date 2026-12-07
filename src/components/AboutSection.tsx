import React from "react";
import type { Artist } from "../types/portfolio";
import { SectionLabel } from "./ui/SectionLabel";

interface AboutSectionProps {
  artist: Artist;
}

export function AboutSection({ artist }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 min-h-[calc(100vh-5rem)] flex flex-col justify-center py-12 md:py-16 lg:py-20"
    >
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-14">
          <SectionLabel number="01">About the artist</SectionLabel>

          <div>
            <p className="font-display text-[clamp(2.2rem,4.2vw,4.5rem)] leading-[1.05] tracking-[-0.03em]">
              {artist.about.lead}
            </p>

            <div className="mt-8 grid gap-8 border-t border-white/15 pt-7 md:grid-cols-2 lg:mt-10">
              <div className="space-y-5">
                {artist.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="body-copy">
                    {paragraph}
                  </p>
                ))}
              </div>
              <blockquote className="border-l border-gold pl-6 font-display text-xl italic leading-relaxed text-paper/85 md:text-2xl lg:text-3xl">
                “{artist.about.quote}”
              </blockquote>
            </div>

            {/* Quick Navigation Numbers */}
            <div className="mt-10 grid border-y border-white/15 sm:grid-cols-2 lg:grid-cols-5">
              {artist.quickNav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group border-b border-white/10 px-4 py-4 last:border-b-0 sm:border-r lg:border-b-0 transition-colors hover:bg-white/[0.02]"
                >
                  <span className="text-[9px] font-semibold text-gold">{item.num}</span>
                  <span className="mt-2 block text-[10px] uppercase leading-5 tracking-[0.15em] text-paper/50 transition group-hover:text-paper">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
