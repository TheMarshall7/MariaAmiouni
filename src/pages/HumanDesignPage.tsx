import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Compass, Users, Sparkles, Workflow, Eye, ArrowUpRight } from "lucide-react";
import { Button, FadeIn } from "../components/Common";
import { Hero } from "../components/Hero";
import { FloatingSpecks } from "../components/FloatingSpecks";
import { Screen } from "../components/Screen";

const energyTypes = [
  {
    num: "01",
    type: "Generator",
    shade: "from-[#175a49] to-[#155343]",
    light: false,
    tagline: "You were built to do the work you love.",
    description: "The exhaustion comes from doing everyone else's. Your power lies in response, waiting for life to spark your sacral engine before you commit your life force.",
    badge: "Built for Passion & Response",
    icon: Compass
  },
  {
    num: "02",
    type: "Manifesting Generator",
    shade: "from-[#506b48] to-[#4b6543]",
    light: false,
    tagline: "You were never meant to do one thing.",
    description: "The world just hasn't caught up yet. You are a multi-passionate force, designed to skip steps, pivot quickly, and map new routes that others find chaotic but you find vital.",
    badge: "Multi-Passionate Speed & Fire",
    icon: Sparkles
  },
  {
    num: "03",
    type: "Projector",
    shade: "from-[#bad2ca] to-[#b2ccc3]",
    light: true,
    tagline: "You see what others can't.",
    description: "You were never meant to push. You were meant to be invited. Your gift is deep, penetrating guidance. When recognized and invited, you direct energy with master-level clarity.",
    badge: "Guiding Visionary & Seer",
    icon: Eye
  },
  {
    num: "04",
    type: "Manifestor",
    shade: "from-[#12483b] to-[#104135]",
    light: false,
    tagline: "You were built to initiate.",
    description: "The anger comes from waiting for permission you were never supposed to need. You are designed to impact, to blast open doors, and to inform others of your direction before you move.",
    badge: "Initiating Catalyst & Trailblazer",
    icon: Workflow
  },
  {
    num: "05",
    type: "Reflector",
    shade: "from-[#dce6d3] to-[#d4e0ca]",
    light: true,
    tagline: "You are rare. A mirror for the world around you.",
    description: "Your environment is everything. As a lunar being, you absorb and mirror the health of the community around you. You are here to taste the frequency of spaces and guide from a place of wisdom.",
    badge: "Cosmic Mirror & Truth Teller",
    icon: Users
  }
];

export const HumanDesignPage: React.FC = () => {
  return (
    <main className="bg-paper overflow-hidden">
      <Hero
        eyebrow="The Energetic Architecture"
        title="Human"
        accent="design"
        quote={'"You have always operated differently. Made decisions differently. Needed things others didn\'t seem to need."'}
        text="And somewhere along the way you were told that was the problem. It wasn't. It was your design."
        image={{ src: "/_273.jpg", alt: "Human Design", alignTop: true }}
        actions={
          <>
            <a href="#offerings" className="contents">
              <Button variant="sage">Explore Readings</Button>
            </a>
            <a href="#types" className="contents">
              <Button variant="outline" className="!border-2 !border-white !text-white bg-transparent hover:!bg-white hover:!text-forest">
                Understand the Types
              </Button>
            </a>
          </>
        }
      />

      {/* MARIA'S NARRATIVE */}
      <Screen className="bg-white px-8 text-ink" tail>
        <FloatingSpecks count={40} spread={16} />
        <div className="container mx-auto max-w-6xl relative z-10">
          <FadeIn className="airy-stack text-center">
            <span className="text-forest tracking-[0.5em] uppercase font-bold text-[11px] block">
              A Path of Remembrance
            </span>

            <p className="text-4xl md:text-6xl font-serif italic text-forest leading-[1.25] text-balance max-w-5xl mx-auto pb-[clamp(0.5rem,4svh,3rem)]">
              "Human Design gave me a language for what I had always felt but couldn't defend."
            </p>

            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-12 lg:gap-16 max-w-5xl mx-auto text-left text-lg font-light leading-[1.8] text-ink/85 text-pretty">
              <p>
                It showed me why I was exhausted by the way I was working, why certain relationships drained me, and why I kept overriding my own knowing. It gave me permission to operate in alignment with the natural cycles of my energy body.
              </p>
              <div aria-hidden className="hidden md:block w-px bg-forest/20" />
              <p>
                That's what I want to give you. Not more mental rules to remember, but a remembering of how you were already built to navigate this life with clarity and self-trust.
              </p>
            </div>

            <div className="flex items-center justify-center gap-5 pt-[clamp(1rem,5svh,3.5rem)]">
              <span aria-hidden className="hidden md:block h-px w-10 shrink-0 bg-forest/30" />
              <p className="font-serif italic text-forest text-2xl lg:text-3xl leading-snug text-balance">
                It wasn't a personality test. It was a homecoming.
              </p>
              <span aria-hidden className="hidden md:block h-px w-10 shrink-0 bg-forest/30" />
            </div>
          </FadeIn>
        </div>
      </Screen>

      {/* ENERGY TYPES GRID - EXTRA PREMIUM DARK STAGGERED PANELS */}
      <section id="types" className="bg-[#012f27] px-8 pt-32 pb-28 text-cream relative overflow-hidden">
        <FloatingSpecks tone="light" count={28} spread={14} />
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-sage/5 rounded-full blur-[160px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cream/3 rounded-full blur-[140px]"></div>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-10 space-y-6">
            <h2 className="text-5xl md:text-7xl font-semibold text-cream uppercase">
              The Five <span className="font-serif italic text-sage lowercase font-light">blueprints.</span>
            </h2>
            <div className="w-12 h-px bg-sage/20 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
            {energyTypes.map((t, i) => {
              const IconComponent = t.icon;
              const lastRowCenter = i === 3 ? "lg:col-start-2" : i === 4 ? "lg:col-start-4 md:col-span-2" : "";
              const title = t.light ? "text-[#04332A]" : "text-cream";
              const body = t.light ? "text-[#04332A]/80" : "text-cream/80";
              const rule = t.light ? "border-[#04332A]/20" : "border-cream/20";
              return (
                <FadeIn
                  key={t.type}
                  className={`premium-card p-8 lg:p-10 lg:col-span-2 bg-gradient-to-br ${t.shade} rounded-sm ring-1 ring-white/10 flex flex-col justify-between min-h-[430px] lg:min-h-[min(34rem,calc(100svh-20rem))] ${lastRowCenter}`}
                >
                  <IconComponent
                    aria-hidden
                    strokeWidth={0.6}
                    className={`absolute -bottom-12 -right-12 w-56 h-56 opacity-10 pointer-events-none ${title}`}
                  />

                  <div className="space-y-7 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className={`text-5xl font-serif italic opacity-50 ${title}`}>{t.num}</span>
                      <span className={`w-12 h-12 rounded-full border flex items-center justify-center ${rule} ${title}`}>
                        <IconComponent className="w-5 h-5" strokeWidth={1.25} />
                      </span>
                    </div>

                    <h3 className={`text-3xl font-serif italic uppercase leading-none ${title}`}>{t.type}</h3>

                    <div className="space-y-3">
                      <p className={`text-lg font-semibold font-sans leading-snug ${title}`}>{t.tagline}</p>
                      <p className={`text-base font-light leading-relaxed font-sans ${body}`}>{t.description}</p>
                    </div>
                  </div>

                  <div className={`pt-6 border-t mt-8 relative z-10 ${rule}`}>
                    <span className={`text-[10px] tracking-widest font-bold uppercase ${body}`}>{t.badge}</span>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* WAYS TO WORK TOGETHER */}
      <section id="offerings" className="relative overflow-hidden bg-paper px-6 sm:px-8 pt-32 pb-32 text-ink">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-forest/[0.01] skew-x-12 translate-x-1/4 pointer-events-none"></div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-10 space-y-6">
            <span className="text-forest/60 tracking-[0.45em] uppercase font-bold text-xs block">
              The Services
            </span>
            <h2 className="text-5xl md:text-7xl font-semibold text-ink uppercase">
              Ways We Can <span className="font-serif italic text-forest lowercase font-light">collaborate.</span>
            </h2>
            <div className="w-12 h-px bg-forest/20 mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {/* CARD 1: ONE OFF READING (White / Minimalist Premium) */}
            <FadeIn className="bg-white border border-forest/10 p-8 lg:p-10 xl:p-12 rounded-sm hover:shadow-2xl hover:border-forest/20 transition-all duration-1000 flex flex-col justify-between lg:min-h-[min(48rem,calc(100svh-8rem))]">
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-[0.3em] uppercase font-bold text-forest/50">Single Immersion</span>
                  <div className="w-1.5 h-1.5 bg-forest/30 rounded-full"></div>
                </div>
                
                <h3 className="text-4xl lg:text-[clamp(1.5rem,2.6vw,2.5rem)] break-words font-serif italic text-forest uppercase leading-tight">
                  A one off reading
                </h3>
                
                <p className="text-lg font-light text-ink/80 leading-relaxed">
                  This is where most people begin. We sit with your chart, your energy type, your authority, your defined and undefined centers and I show you what it actually means for the way you live, love, and work.
                </p>
                
                <ul className="space-y-5 pt-8 border-t border-forest/5">
                  {[
                    "Individual reading: your chart, your life, your mission",
                    "Couples reading: two charts, one relationship, and the invisible dynamics running between you",
                    "Family Penta: the chart that forms when a family unit comes together, and what it asks of each person"
                  ].map((bullet, i) => (
                    <li key={i} className="flex gap-4 text-base font-light text-ink/75 leading-relaxed">
                      <Star className="w-4 h-4 text-forest/40 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-forest/5 mt-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-widest text-ink/40 uppercase font-semibold">Exchange</p>
                  <div className="flex flex-col gap-1">
                    <p className="text-4xl font-serif italic text-forest">750 AED <span className="text-sm font-sans not-italic text-ink/65">/ 60 mins</span></p>
                  </div>
                </div>
                
                <Link to="/booking/human-design" className="block">
                  <Button variant="primary" className="w-full text-center py-4 flex items-center justify-center gap-2 group">
                    Book a reading <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            {/* CARD 2: SIGNATURE WOVEN CONTAINER (Dominant Green Premium) */}
            <FadeIn className="bg-forest text-cream p-8 lg:p-10 xl:p-12 rounded-sm shadow-2xl hover:shadow-[0_35px_80px_rgba(2,69,59,0.25)] transition-all duration-1000 flex flex-col justify-between lg:min-h-[min(48rem,calc(100svh-8rem))] relative overflow-hidden ring-1 ring-sage/20">
              <div className="absolute top-0 right-0 p-8 lg:p-10 xl:p-12 rounded-sm opacity-5 pointer-events-none">
                <Compass className="w-48 h-48" />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-[0.3em] uppercase font-bold text-sage/80">Deep Alignment</span>
                  <span className="text-[9px] border border-sage/30 px-3 py-1 uppercase tracking-widest text-sage font-bold rounded-sm">Signature</span>
                </div>
                
                <h3 className="text-4xl lg:text-[clamp(1.5rem,2.6vw,2.5rem)] break-words font-serif italic text-sage uppercase leading-tight">
                  Woven into Unhookable
                </h3>
                
                <p className="text-lg font-light text-cream/80 leading-relaxed">
                  If you are ready for more than a single session, if you want your Human Design to become a living practice rather than a one-time revelation, this is the deeper container. Your chart becomes a thread running through everything we do together: your decisions, your energy, your purpose, your healing.
                </p>
                
                <div className="border-l-2 border-sage/40 pl-5 py-2 text-base italic text-sage/90 font-light leading-relaxed">
                  Includes personalized chart integrations, bi-monthly integration mappings, and ongoing decision support tailored exactly to your environment.
                </div>
              </div>

              <div className="pt-8 border-t border-cream/10 mt-8 space-y-6 relative z-10">
                <div className="space-y-2">
                  <p className="text-xs tracking-widest text-cream/40 uppercase font-semibold">Exchange</p>
                  <div>
                    <p className="text-4xl lg:text-[clamp(1.5rem,2.6vw,2.5rem)] break-words font-serif italic text-sage">1,100 AED <span className="text-sm font-sans not-italic text-cream/65">/ session</span></p>
                    <p className="text-sm font-light text-cream/60 mt-1 uppercase tracking-wider">2 sessions a month (Total: 3,300 AED)</p>
                  </div>
                </div>
                
                <Link to="/booking/unhookable" className="block">
                  <Button variant="sage" className="w-full text-center py-4 flex items-center justify-center gap-2 group">
                    Apply for Unhookable <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            {/* CARD 3: CORPORATE TEAMS (White / Minimalist Premium) */}
            <FadeIn className="bg-white border border-forest/10 p-8 lg:p-10 xl:p-12 rounded-sm hover:shadow-2xl hover:border-forest/20 transition-all duration-1000 flex flex-col justify-between lg:min-h-[min(48rem,calc(100svh-8rem))]">
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-[0.3em] uppercase font-bold text-forest/50">Collective Dynamics</span>
                  <div className="w-1.5 h-1.5 bg-forest/30 rounded-full"></div>
                </div>
                
                <h3 className="text-4xl lg:text-[clamp(1.5rem,2.6vw,2.5rem)] break-words font-serif italic text-forest uppercase leading-tight">
                  For teams & orgs
                </h3>
                
                <p className="text-lg font-light text-ink/80 leading-relaxed">
                  Human Design isn't only personal work. Understanding the energy types, communication styles, and decision-making strategies within a team changes everything.
                </p>
                
                <p className="text-lg font-light text-ink/75 leading-relaxed">
                  How people collaborate, where friction comes from, and how to lead in a way that brings out what each person is actually here to do.
                </p>
                
                <div className="border-t border-forest/5 pt-6 text-base text-ink/75 italic font-light leading-relaxed">
                  I'm available for corporate readings, team sessions, and leadership workshops tailored to your organization's environment.
                </div>
              </div>

              <div className="pt-8 border-t border-forest/5 mt-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-widest text-ink/40 uppercase font-semibold">Services</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-sm text-forest uppercase font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" /> Corporate Readings
                    </li>
                    <li className="flex items-center gap-3 text-sm text-forest uppercase font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" /> Leadership Workshops
                    </li>
                  </ul>
                </div>
                
                <Link to="/contact" className="block">
                  <Button variant="outline" className="w-full text-center py-4 flex items-center justify-center gap-2 group">
                    Enquire about corporate work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  );
};
