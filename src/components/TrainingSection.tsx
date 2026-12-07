import React from "react";
import type { WorkshopsAndTraining } from "../types/portfolio";
import { assetUrl } from "../data/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface TrainingSectionProps {
  workshopsAndTraining: WorkshopsAndTraining;
}

export function TrainingSection({ workshopsAndTraining }: TrainingSectionProps) {
  return (
    <section id="workshops" className="scroll-mt-20 bg-paper py-14 text-ink md:py-20 lg:py-24">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-14">
          {/* Left Column: Section Label & Feature Image */}
          <div>
            <SectionLabel number="05" className="text-ink">
              Training
            </SectionLabel>
            <div className="mt-8 aspect-[9/16] overflow-hidden bg-stone-300">
              <ImageWithFallback
                src={assetUrl(workshopsAndTraining.image)}
                alt="Acting workshops and training"
                label="Training"
              />
            </div>
          </div>

          {/* Right Column: Title, Intro & Masterclasses List */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/60">
              {workshopsAndTraining.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.95] tracking-[-0.035em]">
              {workshopsAndTraining.title}
            </h2>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink/70">
              {workshopsAndTraining.intro}
            </p>

            <div className="mt-10 lg:mt-12">
              {workshopsAndTraining.workshops.map((workshop, index) => (
                <article
                  key={workshop.title}
                  className="grid gap-4 border-t border-ink/15 py-6 sm:grid-cols-[3rem_1fr]"
                >
                  <span className="text-[10px] font-semibold text-ink/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                      <h3 className="font-display text-2xl leading-snug md:text-3xl text-ink">
                        {workshop.title}
                      </h3>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/60">
                        {workshop.group}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{workshop.facilitator}</p>
                      <p className="mt-0.5 text-xs text-ink/55">{workshop.designation}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink/70">
                        {workshop.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
