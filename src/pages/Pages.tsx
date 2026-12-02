import React from "react";
import { motion } from "framer-motion";
import { Star, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { OfferingsSection } from "../components/OfferingsSection";
import { INNER_LIBRARY_CONTENTS } from "../constants/innerLibrary";
import { Button, FadeIn } from "../components/Common";
import { INSTAGRAM_FEED_EMBED_URL } from "../constants/ghl";
import { Screen } from "../components/Screen";
import { FloatingSpecks } from "../components/FloatingSpecks";


export const MentorshipPage: React.FC = () => (
  <main className="bg-paper overflow-hidden">
    <Hero
      eyebrow="1-on-1 Mentorship"
      title="Unhookable"
      quote="Blending Human Design, Gene Keys, Astrology and sacred ritual, I create spaces where you return to the frequency that was always yours."
      image={{ src: "/_31.jpg", alt: "Maria Amiouni" }}
      actions={
        <>
          <Link to="/booking/unhookable" className="contents">
            <Button variant="sage">Book a Meeting</Button>
          </Link>
          <a href="#container" className="contents">
            <Button variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-forest">
              See What's Inside
            </Button>
          </a>
        </>
      }
    />

    <Screen id="container" className="bg-paper px-6 sm:px-8 text-ink" tail>
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-[5fr_6fr] gap-10 md:gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5] w-full max-w-[min(30rem,70svh)] mx-auto overflow-hidden rounded-sm">
            <img src="/_401.jpg" className="absolute inset-0 w-full h-full object-cover grayscale-[10%]" alt="Maria Amiouni" />
          </div>

          <FadeIn className="airy-stack">
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-semibold uppercase leading-[1.05]">
              The deepest <span className="block font-serif italic text-forest normal-case font-light">container I hold.</span>
            </h2>
            <p className="text-lg font-light leading-relaxed text-ink/80 text-pretty max-w-xl">
              We work together over time through your Human Design, Gene Keys, somatic practice and Energy Healing to unravel the patterns that have kept you circling, and rebuild from the truth of who you actually are.
            </p>
            <ul className="border-t border-ink/10">
              {["Customized 3 and 6 month containers", "Bi-monthly 60-minute immersion sessions", "Access to Inner Library", "WhatsApp support for ongoing integration", "Bespoke somatic practices and ritual guides"].map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 border-b border-ink/10 py-3.5">
                  <span className="text-xl font-serif italic text-forest/70 w-8 shrink-0">0{i + 1}</span>
                  <span className="text-base md:text-lg font-light text-ink/85">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/booking/unhookable" className="contents">
              <Button variant="primary" className="self-start">Book a Meeting</Button>
            </Link>
          </FadeIn>
        </div>
      </div>
    </Screen>

    {/* INNER LIBRARY */}
    <Screen className="bg-forest px-6 sm:px-8 text-cream" tail>
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn className="airy-stack">
            <div className="space-y-5">
              <p className="text-sage tracking-[0.45em] uppercase font-semibold text-[10px]">Included in 1:1</p>
              <h2 className="text-4xl md:text-5xl xl:text-6xl font-semibold text-cream uppercase leading-[1.05]">
                Access to <span className="block font-serif italic text-sage lowercase font-light tracking-normal">Inner Library</span>
              </h2>
            </div>
            <div className="space-y-5 text-lg font-light text-cream/90 leading-relaxed text-pretty">
              <p>This is a living, evolving library created exclusively for those in my 1:1 containers.</p>
              <p>It is not a course to complete, nor a checklist to move through. Within this library, you&apos;ll find a growing collection of:</p>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-8">
            <ul className="flex flex-col gap-3">
              {INNER_LIBRARY_CONTENTS.map((item, i) => (
                <li key={item} className="flex items-center gap-5 rounded-sm bg-cream px-6 py-5 text-forest shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]">
                  <span className="text-xl font-serif italic text-forest/60 w-7 shrink-0">0{i + 1}</span>
                  <span className="text-sm md:text-base uppercase tracking-[0.18em] font-semibold">{item}</span>
                  <BookOpen aria-hidden className="ml-auto w-4 h-4 shrink-0 text-forest/50" strokeWidth={1.25} />
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-sage pl-6 font-serif italic text-lg md:text-xl text-cream leading-snug text-pretty">
              New offerings will be added regularly, reflecting the questions, thresholds, and initiations that naturally arise in the 1:1 work.
            </p>
          </div>
        </div>
      </div>
    </Screen>

    <section className="bg-white px-6 sm:px-8 pt-32 pb-28 text-ink">
      <div className="container mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-ink/50 tracking-[0.45em] uppercase font-semibold text-[10px] mb-8">Client reflections</p>
          <h2 className="text-5xl md:text-7xl font-semibold text-ink uppercase mb-6">
            Witnessed{" "}
            <span className="font-serif italic text-forest lowercase font-light text-4xl md:text-5xl tracking-normal">
              shifts.
            </span>
          </h2>
          <p className="text-lg md:text-xl font-light text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Glimpses into the inner movement and profound breakthroughs experienced within Unhookable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {[
            {
              category: "Energy work",
              quote:
                "I feel like I didn't really know it but I always kind of had 1 foot in and foot out of spirituality and never really opened myself enough to let it in… I had such a different experience this time doing the reiki, I genuinely feel like I've expanded, my heart feels fuller and I believe in myself a whole lot more.",
            },
            {
              category: "Human design",
              quote:
                "Thank you for all the human design reading and your classes. I love myself more everyday and I believe more everyday! You're wonderful and I'm blessed to know you and have the opportunity to say this all again to your divine being.",
            },
            {
              category: "1-on-1 Mentorship",
              quote:
                "Thanks for giving me the space to explore and to make realizations. Huge impact since our first session.",
            },
            {
              category: "Somatic inquiry",
              quote:
                "It was a pleasure meeting with you and listening to you validated a lot of things that I thought were normal in me as a person. Connecting the dots helps me adjust even more and seeing things clearly now. The future is bright.",
            },
          ].map((t, i) => {
            const shade = [
              "bg-[#175a49] text-cream",
              "bg-[#bad2ca] text-[#04332A]",
              "bg-[#4f6a47] text-cream",
              "bg-[#dce6d3] text-[#04332A]",
            ][i % 4];
            return (
            <FadeIn
              key={i}
              className={`premium-card rounded-sm p-8 lg:p-12 flex flex-col justify-between min-h-[280px] lg:min-h-[360px] ${shade}`}
            >
              <div className="flex items-start justify-between gap-4 mb-8">
                <span className="text-[10px] tracking-[0.35em] uppercase font-bold opacity-80">{t.category}</span>
                <Star className="w-6 h-6 shrink-0 opacity-50 fill-transparent" strokeWidth={1.1} />
              </div>
              <p className="text-base md:text-lg lg:text-xl font-light leading-relaxed opacity-90 flex-1">{t.quote}</p>
              <div className="pt-10 mt-auto border-t border-current/20">
                <p className="text-[10px] tracking-[0.35em] uppercase font-bold opacity-60">Anonymous</p>
              </div>
            </FadeIn>
            );
          })}
        </div>
      </div>
    </section>

    <OfferingsSection />

    {/* LET'S BE FRIENDS GALLERY */}
    <Screen className="bg-[#012f27] text-cream relative overflow-hidden -mt-px" tail>

      <div className="container mx-auto px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-6xl md:text-8xl font-semibold text-cream uppercase leading-[0.85] mb-6">
            LET'S BE <span className="font-serif italic text-cream lowercase font-light">Friends</span>
          </h2>
          <a
            href="https://www.instagram.com/maria.amiouni"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] tracking-[0.5em] uppercase font-semibold text-cream/40 hover:text-cream transition-colors duration-500 inline-block"
          >
            @maria.amiouni · open on Instagram
          </a>
        </div>

        {/* Paste a SnapWidget / Elfsight iframe URL in INSTAGRAM_FEED_EMBED_URL (src/constants/ghl.ts) for a live grid */}
        <div className="max-w-4xl mx-auto rounded-sm overflow-hidden border border-cream/10 bg-ink/40 min-h-[320px]">
          {INSTAGRAM_FEED_EMBED_URL ? (
            <iframe
              src={INSTAGRAM_FEED_EMBED_URL}
              title="Instagram feed"
              className="w-full min-h-[480px] border-0 bg-transparent"
              loading="lazy"
            />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 p-4">
              {["/_304.jpg", "/_31.jpg", "/_310.jpg", "/_401.jpg", "/_418.jpg", "/_423.jpg"].map((src, i) => (
                <motion.a
                  key={src}
                  href="https://www.instagram.com/maria.amiouni"
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square overflow-hidden group block"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.8 }}
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>
      <FloatingSpecks tone="light" count={22} spread={20} />
    </Screen>
  </main>
);

