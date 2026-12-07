"use client";

import React, { useState } from "react";
import type { Production } from "../types/portfolio";
import { assetUrl } from "../data/portfolio";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { PlusIcon } from "./ui/Icons";

interface TheatreCardProps {
  production: Production;
  index: number;
}

export function TheatreCard({ production, index }: TheatreCardProps) {
  const [open, setOpen] = useState(index === 0);

  return (
    <article className="border-t border-white/15 last:border-b">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`production-${production.id}`}
        onClick={() => setOpen((prev) => !prev)}
        className="group grid w-full gap-5 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:items-center md:py-8 cursor-pointer"
      >
        <span className="text-[10px] font-semibold tracking-[0.22em] text-gold/80">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <span className="block font-display text-2xl leading-none transition-colors group-hover:text-gold sm:text-3xl md:text-5xl">
            {production.title}
          </span>
          <span className="mt-1.5 block text-xs sm:text-sm text-paper/50">
            {production.bengaliTitle}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6 md:justify-end">
          <span className="text-[10px] uppercase tracking-[0.18em] text-paper/55">
            As {production.character}
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-gold group-hover:text-gold">
            <PlusIcon open={open} />
          </span>
        </div>
      </button>

      <div
        id={`production-${production.id}`}
        className={`experience-panel ${open ? "experience-panel-open" : ""}`}
      >
        <div className="grid gap-8 pb-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:pl-[6.5rem]">
          <div className="image-frame aspect-[4/3] md:aspect-[4/5] max-h-[480px]">
            <ImageWithFallback
              src={assetUrl(production.image)}
              alt={`${production.title} theatre production`}
              label={production.title}
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="eyebrow">{production.tagline}</p>
              <p className="body-copy mt-4 whitespace-pre-line text-sm sm:text-base">
                {production.fullDescription}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {production.themes.map((theme) => (
                  <span key={theme} className="tag">
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="mb-4 flex justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-paper/40">
                <span>Performance history</span>
                <span>{production.shows.length} shows</span>
              </div>
              {production.shows.map((show) => (
                <div
                  key={`${show.event}-${show.year}`}
                  className="grid gap-1 border-t border-white/10 py-3 text-xs leading-5 sm:grid-cols-[1fr_1.4fr_auto] sm:gap-4"
                >
                  <span className="text-paper/85 font-medium">{show.event}</span>
                  <span className="text-paper/50">{show.venue}</span>
                  <span className="text-gold font-medium">{show.year}</span>
                </div>
              ))}
              <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-paper/40">
                Playwright / Director · {production.playwright}
                {production.theatreGroup ? ` · ${production.theatreGroup}` : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
