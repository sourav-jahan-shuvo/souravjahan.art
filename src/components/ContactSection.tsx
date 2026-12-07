import React from "react";
import type { Contact } from "../types/portfolio";
import { SectionLabel } from "./ui/SectionLabel";
import { ArrowIcon } from "./ui/Icons";

interface ContactSectionProps {
  contact: Contact;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section id="contact" className="scroll-mt-20 bg-gold py-14 text-ink md:py-20 lg:py-24">
      <div className="page-shell">
        <SectionLabel number="08" className="text-ink">
          Contact
        </SectionLabel>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <h2 className="font-display text-[clamp(3.5rem,7.5vw,7.5rem)] leading-[0.85] tracking-[-0.04em]">
              {contact.heading}
              <br />
              <span className="italic">{contact.subheading}</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-base">
              {contact.note}
            </p>
          </div>

          <div className="border-t border-ink/20 pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/60">
              Direct contact
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-4 block border-b border-ink/20 pb-3 font-display text-2xl transition hover:opacity-60 sm:text-3xl"
            >
              {contact.email}
            </a>
            <a
              href={contact.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="block border-b border-ink/20 py-3 font-display text-2xl transition hover:opacity-60 sm:text-3xl"
            >
              {contact.phoneDisplay}
            </a>
            <p className="border-b border-ink/20 py-3 text-sm text-ink/75 font-medium">
              {contact.locations}
            </p>
            <a
              href={`mailto:${contact.email}?subject=Portfolio enquiry`}
              className="group mt-6 flex w-fit items-center gap-4 bg-ink px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper transition-all duration-300 hover:bg-paper hover:text-ink shadow-md"
            >
              <span>Start a conversation</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
