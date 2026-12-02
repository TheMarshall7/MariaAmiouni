import React from "react";
import { motion } from "framer-motion";
import { FadeIn } from "./Common";
import { Screen } from "./Screen";

type AboutMariaProps = {
  eyebrow?: string;
  title: React.ReactNode;
  image: string;
  /** A shorter version, without the founder paragraph or the role tags. */
  condensed?: boolean;
};

/** Maria's introduction, shared by the home page and the pilgrimage host section. */
export const AboutMaria: React.FC<AboutMariaProps> = ({ eyebrow, title, image, condensed }) => (
  <Screen className="bg-paper" tail>
    <div className="container mx-auto max-w-7xl px-8 md:px-12 lg:px-16">
      <div className="grid md:grid-cols-[6fr_7fr] gap-10 md:gap-10 lg:gap-14 items-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative order-2 md:order-1"
        >
          {/* OVAL MASK INSPIRATION */}
          <div className="aspect-[4/5] w-full max-w-[min(34rem,64svh)] mx-auto rounded-[50%] overflow-hidden border border-forest/10 bg-cream group shadow-[0_0_100px_rgba(2,69,59,0.12)] transition-all duration-1000">
            <img 
              src={image} 
              alt="Maria Amiouni" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s] grayscale-[30%] hover:grayscale-0" 
            />
          </div>
        </motion.div>

        <FadeIn className="screen-stack order-1 md:order-2">
          <div className="space-y-3">
            {eyebrow && <p className="text-forest tracking-[0.5em] uppercase font-semibold text-[10px]">{eyebrow}</p>}
            <h2 className="screen-title font-semibold text-ink">{title}</h2>
          </div>
          
          <div className="screen-stack">
            <p className="screen-quote text-balance font-serif italic text-ink/90 border-l-2 border-sage pl-8">
              I'm a spiritual mentor, writer, and teacher devoted to one thing: helping you remember what you've always known.
            </p>
            
            <div className="reading-body flex flex-col gap-[0.8em] font-light text-ink/90">
               <p>I believe you came here with an innate wisdom, magnetism that is unique to you. I’m not here to teach you more, but remind you to return to the rhythm of the Earth, the intelligence of your body, and the truth of your soul.</p>
               <p>My work weaves together Human Design, Gene Keys, Astrology, and sacred ritual into a single sacred language, spaces where transformation, reflection, and renewal become possible.</p>
               {!condensed && (
                 <p>As the founder of The Phoenix Rising Summit and Sacred Spaces, I've guided hundreds of people through the cycles of life, death, and rebirth because I've walked those cycles myself.</p>
               )}
               <p>My approach is rooted in devotion, beauty, and truth. I'm here to help you reconnect with your body, align with your purpose, and live from the frequency that is undeniably, unapologetically yours.</p>
            </div>

            {!condensed && (
              <div className="flex flex-nowrap gap-2 lg:gap-3 pt-4 border-t border-ink/5">
                <span className="whitespace-nowrap text-[8px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] xl:tracking-[0.3em] uppercase font-bold border border-ink/10 px-3 sm:px-4 xl:px-6 py-2 rounded-full text-forest">Human Design Guide</span>
                <span className="whitespace-nowrap text-[8px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] xl:tracking-[0.3em] uppercase font-semibold border border-sage/40 px-3 sm:px-4 xl:px-6 py-2 rounded-full text-sage">Somatic Mentor</span>
                <span className="whitespace-nowrap text-[8px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] xl:tracking-[0.3em] uppercase font-bold border border-ink/10 px-3 sm:px-4 xl:px-6 py-2 rounded-full text-ink/60">Space Holder</span>
              </div>
            )}
          </div>


        </FadeIn>
      </div>
    </div>
  </Screen>
);
