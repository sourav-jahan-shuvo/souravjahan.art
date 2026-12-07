"use client";

import React, { useState } from "react";
import type { FilmExperience } from "../types/portfolio";
import { assetUrl } from "../data/portfolio";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { PlusIcon } from "./ui/Icons";

interface FilmExperienceCardProps {
  experience: FilmExperience;
  index: number;
}

export function FilmExperienceCard({ experience, index }: FilmExperienceCardProps) {
  const [open, setOpen] = useState(index === 0);

  return (
    <article className="border-t border-white/15 last:border-b">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="group grid w-full gap-5 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:items-end md:py-8 cursor-pointer"
      >
        <span className="text-[10px] font-semibold tracking-[0.22em] text-gold/80">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <span className="eyebrow">
            {experience.badge} · {experience.role}
          </span>
          <span className="mt-3 block font-display text-3xl transition-colors group-hover:text-gold sm:text-5xl md:text-6xl">
            {experience.title}
          </span>
          <span className="mt-1.5 block text-xs sm:text-sm text-paper/50">
            {experience.bengaliTitle}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-paper/55">
          <span>{open ? "Close story" : "View full story"}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-gold group-hover:text-gold">
            <PlusIcon open={open} />
          </span>
        </div>
      </button>

      <div className={`experience-panel ${open ? "experience-panel-open" : ""}`}>
        <div className="grid gap-8 pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pl-[6.5rem]">
          <div>
            <div className="image-frame aspect-[16/11]">
              <ImageWithFallback
                src={assetUrl(experience.image)}
                alt={experience.title}
                label={experience.title}
              />
            </div>
            <p className="mt-5 border-l border-gold pl-5 text-sm leading-relaxed text-paper/60">
              {experience.synopsis}
            </p>
          </div>

          <div>
            <p className="body-copy whitespace-pre-line text-sm sm:text-base">
              {experience.fullDescription}
            </p>

            <div className="mt-8 border-t border-white/15 pt-4">
              {experience.credits.map((credit) => (
                <div key={credit.role} className="credit-row border-b border-white/10 py-3">
                  <span>{credit.role}</span>
                  <span className="text-paper/90 font-medium">{credit.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {experience.takeaways.map((takeaway) => (
                <div
                  key={takeaway}
                  className="border-l border-gold pl-4 text-xs leading-5 text-paper/60"
                >
                  {takeaway}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
