import React from "react";
import type { Artist, Contact } from "../types/portfolio";
import { assetUrl } from "../data/portfolio";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { ArrowIcon } from "./ui/Icons";

interface HeroSectionProps {
  artist: Artist;
  contact: Contact;
}

export function HeroSection({ artist, contact }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] pt-20 flex flex-col justify-end overflow-hidden"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-x-0 bottom-0 top-0 z-0">
        <ImageWithFallback
          src={assetUrl(artist.heroImage)}
          alt={artist.heroImageAlt}
          label={artist.name}
          className="object-cover object-[center_25%] grayscale contrast-110 brightness-90 transition-all duration-1000 scale-[1.02]"
        />
        {/* Cinematic gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <div className="grain absolute inset-0 opacity-20 pointer-events-none" />
      </div>

      {/* Hero Content Shell */}
      <div className="page-shell relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-end pb-12 sm:pb-16 pt-16">
        {/* Meta Bar */}
        <div className="flex items-start justify-between pt-6 text-sm uppercase tracking-[0.24em] text-gold">
          <span className="inline-flex items-center gap-2">
            {artist.tagline}
          </span>
        </div>

        {/* Subtitle */}
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-white/60">
          {artist.subtitle}
        </p>

        {/* Artist Name */}
        <h1 className="max-w-5xl font-display text-[clamp(3.8rem,10.5vw,9.5rem)] leading-[0.82] tracking-[-0.04em] text-white">
          SOURAV
          <br />
          <span className="ml-[4vw] italic">JAHAN <span className="text-gold">SHUVO</span></span>
        </h1>

        {/* Footer Meta Row */}
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-xs sm:text-sm leading-6 text-paper/65">
            Actor, theatre practitioner, and filmmaker exploring existential crises,
            marginalized identities, and the quiet poetry within everyday humanity.
          </p>
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white hover:text-gold transition"
          >
            <span>View Featured Works</span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
              <ArrowIcon className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

