import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { OfferingsSection } from "../components/OfferingsSection";
import { Button, FadeIn } from "../components/Common";
import { BlueprintWheel } from "../components/BlueprintWheel";
import { MailingListSection } from "../components/MailingListSection";
import { Screen } from "../components/Screen";
import { AboutMaria } from "../components/AboutMaria";

export const HomePage: React.FC = () => {
  return (
    <main className="bg-cream overflow-hidden">
      {/* HERO SECTION - Inspired by Screenshot 19-21-40 */}
      <section className="hero-screen relative flex items-center bg-forest overflow-hidden pt-28 pb-8">
        <div className="absolute inset-0 z-0 md:left-1/2">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            src="/_114.jpg"
            alt="Maria Amiouni"
            className="hero-photo hero-photo-animated w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 container mx-auto px-8 w-full h-full flex flex-col items-center md:items-start justify-center pt-4">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="home-hero hero-stack flex flex-col items-center md:items-start md:pr-12 text-center md:text-left max-w-xl"
          >
            <p className="text-sage tracking-[0.4em] uppercase font-semibold text-[10px]">
              SPIRITUAL MENTOR • WRITER • TEACHER
            </p>
            
            <h1 className="home-hero-title text-cream font-semibold uppercase">
              This is a space for <br />
              <span className="font-serif italic text-sage lowercase font-light tracking-normal">those ready to</span> <br />
              remember.
            </h1>
            
            <div className="flex flex-col gap-[clamp(0.6rem,1.6svh,1rem)] text-cream max-w-md">
              <p className="home-hero-quote font-serif italic text-cream leading-snug">
                To remember their body. Their rhythm. Their truth.
              </p>
              <p className="text-sm md:text-base font-light leading-[1.8] text-pretty text-cream/75">
                Blending Human Design, Gene Keys, Astrology and sacred ritual, I create spaces where you return to the frequency that was always yours.
              </p>
            </div>
            
            <div className="hero-actions md:justify-start">
              <Link to="/unhookable" className="contents">
                <Button variant="sage" className="text-ink hover:text-white">Apply for Unhookable</Button>
              </Link>
              <a href="#offerings" className="contents">
                <Button variant="outline" className="!border-white/60 !text-white bg-white/5 backdrop-blur-sm hover:!bg-white hover:!text-forest shadow-md">
                  See all offerings
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <AboutMaria
        eyebrow="About"
        title={
          <>
            HI, I'M <br className="lg:hidden" />
            <span className="font-serif italic text-forest">Maria</span>
          </>
        }
        image="/about_maria_new.jpg"
      />

      {/* HUMAN DESIGN SECTION - WHITE */}
      <Screen className="bg-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-forest/5 skew-x-12 translate-x-1/4"></div>
        <div className="container mx-auto max-w-7xl px-8 md:px-12 lg:px-16 relative z-10 text-ink">
          <div className="grid md:grid-cols-2 gap-12 md:gap-10 lg:gap-16 items-center">
            <FadeIn className="airy-stack">
              <div className="space-y-3">
                <p className="text-forest tracking-[0.5em] uppercase font-semibold text-[10px]">Energetic Architecture</p>
                <h2 className="screen-title font-semibold text-ink uppercase">
                  YOUR <br /><span className="font-serif italic text-forest lowercase tracking-normal">blueprint.</span>
                </h2>
              </div>
              
              <div className="airy-stack">
                <p className="screen-quote text-balance font-serif italic text-ink border-l-2 border-sage pl-8 max-w-xl">
                  Human Design is the synthesis of ancient wisdom and modern genetics, a roadmap to your unique resonance.
                </p>
                <div className="reading-body font-light text-ink/85 max-w-xl font-sans">
                  <p>By understanding your type, strategy, and authority, you begin to decondition from societal expectations and align with your natural frequency. I guide you through the mechanics of your design to unlock clarity, self-trust, and effortless flow.</p>
                </div>
              </div>

              <div>
                <Link to="/human-design" className="contents">
                  <Button variant="outline" className="group">
                    Get your Chart Reading <ArrowRight className="w-4 h-4 ml-4 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="relative w-full max-w-[min(38rem,82svh)] mx-auto"
            >
              <BlueprintWheel />
            </motion.div>
          </div>
        </div>
      </Screen>


      <OfferingsSection />

      <MailingListSection />
    </main>
  );
};
