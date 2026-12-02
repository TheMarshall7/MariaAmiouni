import React from "react";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { MAIN_SITE_LOGO_WHITE } from "../constants/branding";

const mainLinks = [
  { name: "Unhookable", path: "/unhookable" },
  { name: "Human Design", path: "/human-design" },
  { name: "France Pilgrimage", path: "/pilgrimage/france" },
  { name: "Egypt Pilgrimage", path: "/pilgrimage/egypt" },
  { name: "Inner Library", path: "/inner-library" },
  { name: "Contact", path: "/contact" },
];

const legalLinks = [
  { name: "Privacy", path: "/privacy" },
  { name: "Terms", path: "/terms" },
];

export const Footer: React.FC = () => (
  <footer className="bg-[#141414] text-cream px-6 sm:px-8 pt-8 pb-5 border-t border-white/5">
    <div className="container mx-auto max-w-5xl">
      <div className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full items-center justify-between lg:contents">
          <Link to="/" className="shrink-0 lg:order-1">
            <img
              src={MAIN_SITE_LOGO_WHITE}
              alt="Maria Amiouni"
              className="h-12 w-auto max-w-[140px] object-contain opacity-90 hover:opacity-100 transition-opacity"
              width={140}
              height={48}
            />
          </Link>
          <a
            href="https://www.instagram.com/maria.amiouni"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream/80 hover:bg-cream hover:text-[#141414] transition-colors lg:order-3"
            aria-label="Instagram"
          >
            <Instagram className="w-[18px] h-[18px]" />
          </a>
        </div>

        <nav className="grid w-full grid-cols-2 gap-x-6 border-t border-white/10 pt-3 lg:order-2 lg:flex lg:w-auto lg:flex-wrap lg:justify-center lg:gap-x-7 lg:border-0 lg:pt-0">
          {mainLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="py-2.5 lg:py-2 text-[10px] tracking-[0.16em] uppercase font-semibold text-cream/70 hover:text-cream transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-3 flex flex-col-reverse items-center gap-1 border-t border-white/10 pt-3 text-[9px] tracking-[0.18em] uppercase font-semibold text-cream/45 sm:flex-row sm:justify-between lg:mt-6">
        <p>© {new Date().getFullYear()} Maria Amiouni. All rights reserved.</p>
        <div className="flex gap-6">
          {legalLinks.map((link) => (
            <Link key={link.path} to={link.path} className="py-1.5 hover:text-cream transition-colors">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  </footer>
);
