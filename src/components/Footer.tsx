import React from "react";
import type { Contact, Artist } from "../types/portfolio";

interface FooterProps {
  artist: Artist;
  contact: Contact;
}

export function Footer({ artist, contact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink py-7 border-t border-white/10">
      <div className="page-shell flex flex-col gap-4 text-[10px] font-medium uppercase tracking-[0.18em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {currentYear} {artist.name}. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${contact.email}`}
            className="transition-colors hover:text-gold"
          >
            Email
          </a>
          <a
            href={contact.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-gold"
          >
            WhatsApp
          </a>
          <a href="#top" className="transition-colors hover:text-gold">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
