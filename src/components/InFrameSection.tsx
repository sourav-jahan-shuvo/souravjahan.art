"use client";

import React, { useState } from "react";
import type { CastingProfile } from "../types/portfolio";
import { assetUrl } from "../data/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { ArrowIcon } from "./ui/Icons";

interface InFrameSectionProps {
  castingProfile: CastingProfile;
}

export function InFrameSection({ castingProfile }: InFrameSectionProps) {
  const [activePortrait, setActivePortrait] = useState(0);

  const movePortrait = (step: number) => {
    setActivePortrait((current) => {
      const total = castingProfile.portraits.length;
      return (current + step + total) % total;
    });
  };

  const portrait = castingProfile.portraits[activePortrait];

  return (
    <section id="profile" className="scroll-mt-20 bg-paper py-14 text-ink md:py-20 lg:py-24">
      <div className="page-shell">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end lg:mb-12">
          <div>
            <SectionLabel number="02" className="text-ink">
              Casting profile
            </SectionLabel>
            <h2 className="mt-4 font-display text-5xl leading-none tracking-tight md:text-7xl lg:text-8xl">
              {castingProfile.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink/65">
            {castingProfile.description}
          </p>
        </div>

        {/* Portraits Showcase: */}
        <div className="mx-auto grid justify-items-center">
          
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-3 sm:gap-4 lg:gap-5 ">

            {/* Main Portrait */}
            <div className="relative h-[420px] sm:h-[520px] lg:h-[560px] overflow-hidden bg-stone-300">

              <ImageWithFallback
                key={portrait.id}
                src={assetUrl(portrait.file)}
                alt={portrait.alt}
                label={portrait.title}
                className="w-full h-full object-contain"
              />

              {/* Bottom Overlay */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 sm:p-7 text-white">

                <div className="min-w-0">
                  <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                    Portrait {String(activePortrait + 1).padStart(2, "0")} /{" "}
                    {String(castingProfile.portraits.length).padStart(2, "0")}
                  </p>

                  <p className="mt-1 font-display text-2xl sm:text-4xl">
                    {portrait.title}
                  </p>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous portrait"
                    onClick={() => movePortrait(-1)}
                    className="slider-button cursor-pointer"
                  >
                    <ArrowIcon direction="left" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next portrait"
                    onClick={() => movePortrait(1)}
                    className="slider-button cursor-pointer"
                  >
                    <ArrowIcon direction="right" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="
              sm:w-fit
              grid grid-flow-col auto-cols-[115px]
              sm:auto-cols-[140px]
              lg:grid-flow-row lg:auto-cols-auto
              grid-rows-1 lg:grid-rows-3
              lg:grid-cols-2
              gap-2 sm:gap-3
              lg:h-[560px]
              overflow-x-auto lg:overflow-visible
              min-h-0 pb-2 lg:pb-0
              snap-x snap-mandatory
            ">

              {castingProfile.portraits.map((item, index) => {
                const isActive = index === activePortrait;

                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setActivePortrait(index)}
                    className={`group relative flex items-center justify-center min-w-0 min-h-[150px] sm:min-h-[180px] lg:min-h-0 overflow-hidden bg-stone-100 cursor-pointer transition-all duration-300 snap-start ${
                      isActive
                        ? "ring-2 ring-ink ring-offset-2 opacity-100"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    {/* Portrait Image */}
                    <div className="relative h-full aspect-[3/4] max-w-full overflow-hidden bg-stone-300">
                      <ImageWithFallback
                        src={assetUrl(item.file)}
                        alt={item.alt || item.title}
                        label={item.title}
                        className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      />

                      {/* Image Title */}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 pb-2 pt-5 text-[8px] sm:text-[9px] font-medium uppercase tracking-wider text-white">
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}

            </div>

          </div>
        </div>

        {/* Artist Details Section: */}
        <div className="mt-12 lg:mt-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink/80">
            Artist details
          </p>
          <div className="grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {castingProfile.artistDetails.map((detail) => (
              <div
                key={`${detail.label}-${detail.value}`}
                className="border-b border-r border-ink/15 p-5 md:p-6 transition-colors hover:bg-black/[0.02]"
              >
                <p className="text-ink/40 font-semibold text-xs md:text-sm uppercase tracking-[0.16em]">
                  {detail.label}
                </p>
                <p className="mt-2.5  text-xl leading-snug text-ink md:text-2xl">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Physical Appearance Section: Same row-like design as Artist Details */}
        <div className="mt-10 lg:mt-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink/80">
            Physical appearance
          </p>
          <div className="grid border-l border-t border-ink/15 grid-cols-2 lg:grid-cols-4">
            {castingProfile.physicalAppearance.map((detail) => (
              <div
                key={detail.label}
                className="border-b border-r border-ink/15 p-5 md:p-6 transition-colors hover:bg-black/[0.02]"
              >
                <p className="text-ink/40 font-semibold text-xs md:text-sm uppercase tracking-[0.16em]">
                  {detail.label}
                </p>
                <p className="mt-2.5 text-xl leading-snug text-ink md:text-2xl">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Practice: Placed under Physical Appearance */}
        <div className="mt-10 lg:mt-14 border-t border-ink/15 pt-8">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-ink/80">
            Skills & practice
          </p>
          <div className="grid gap-8 sm:grid-cols-3">
            {(Object.entries(castingProfile.skills) as [string, string[]][]).map(([group, skills]) => (
              <div key={group} className="space-y-3">
                <p className=" text-2xl capitalize text-ink">
                  {group.replace(/([A-Z])/g, " $1")}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {skills.map((skill: string) => (
                    <span key={skill} className="tag tag-dark bg-transparent">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
