import React from "react";

type HeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  quote?: React.ReactNode;
  text?: React.ReactNode;
  actions?: React.ReactNode;
  /** Optional photo shown beside the text on desktop and behind it on phones. */
  image?: { src: string; alt: string; /** Taller crop for desktop, so heads clear the menu. */ desktopSrc?: string; /** Show the top of the photo on desktop. */ alignTop?: boolean };
  /** Decorative layer behind the text. */
  backdrop?: React.ReactNode;
  /** Small element under the buttons, such as a scroll hint. */
  footer?: React.ReactNode;
};

/** Full-screen page hero, styled to match the home page. */
export const Hero: React.FC<HeroProps> = ({ eyebrow, title, accent, quote, text, actions, image, backdrop, footer }) => (
  <section className="hero-screen relative flex items-center bg-forest overflow-hidden px-8 pt-28 pb-8 text-cream">
    {image && (
      <div className="absolute inset-0 md:left-1/2">
        <picture>
          {image.desktopSrc && <source media="(min-width: 1024px)" srcSet={image.desktopSrc} />}
          <img
            src={image.src}
            alt={image.alt}
            className={`hero-photo w-full h-full object-cover grayscale-[12%] ${image.desktopSrc || image.alignTop ? "lg:object-top" : ""}`}
          />
        </picture>
      </div>
    )}
    {backdrop}

    <div className="relative z-10 container mx-auto max-w-6xl w-full">
      <div
        className={`home-hero hero-stack flex flex-col ${
          image ? "items-center text-center md:items-start md:text-left md:max-w-[55%]" : "items-center text-center"
        }`}
      >
        <span className="text-sage tracking-[0.4em] uppercase font-semibold text-[10px]">{eyebrow}</span>
        <h1 className="page-hero-title text-cream font-semibold uppercase">
          {title}
          {accent && <span className="font-serif italic text-sage lowercase font-light block">{accent}</span>}
        </h1>
        {(quote || text) && (
          <div className="flex flex-col gap-[clamp(0.6rem,1.6svh,1rem)] max-w-md">
            {quote && <p className="home-hero-quote font-serif italic text-cream leading-snug">{quote}</p>}
            {text && <p className="text-sm md:text-base font-light leading-[1.8] text-pretty text-cream/75">{text}</p>}
          </div>
        )}
        {actions && <div className={`hero-actions ${image ? "md:justify-start" : ""}`}>{actions}</div>}
        {footer}
      </div>
    </div>
  </section>
);
