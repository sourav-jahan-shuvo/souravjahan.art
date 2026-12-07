import React from "react";
import type { Filmmaking, FilmExperience } from "../types/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { FilmExperienceCard } from "./FilmExperienceCard";

interface FilmmakingSectionProps {
  filmmaking: Filmmaking;
}

export function FilmmakingSection({ filmmaking }: FilmmakingSectionProps) {
  const filmExperiences: FilmExperience[] = [filmmaking.featured];

  return (
    <section
      id="filmmaking"
      className="scroll-mt-20 border-y border-white/10 bg-[#121210] py-14 md:py-20 lg:py-24"
    >
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_2.15fr] lg:gap-12">
          <div>
            <SectionLabel number="04">Filmmaking</SectionLabel>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/55">
              Feature production experience, visual storytelling, and collaborative set practice.
            </p>
          </div>

          <div>
            <p className="eyebrow">{filmmaking.eyebrow}</p>
            <h2 className="experience-title">
              Filmmaking <span>Experience</span>
            </h2>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          {filmExperiences.map((experience, index) => (
            <FilmExperienceCard
              key={`${experience.title}-${experience.role}`}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
