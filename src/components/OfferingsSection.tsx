import React from "react";
import { ArrowRight, BookOpen, Compass, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Screen } from "./Screen";

const offerings = [
  {
    eyebrow: "1:1 · Application only",
    name: "Unhookable",
    icon: KeyRound,
    shade: "from-[#175a49] to-[#155343]",
    light: false,
    desc: "This is the deepest container I hold. We work together over time through your Human Design, Gene Keys, somatic practice and Energy Healing to unravel the patterns that have kept you circling, and rebuild from the truth of who you actually are.",
    details: "Personalised to your chart and energy type · Limited spaces",
    cta: "Apply to work together",
    path: "/unhookable",
  },
  {
    eyebrow: "Sacred travel · Immersive",
    name: "Pilgrimage",
    icon: Compass,
    shade: "from-[#506b48] to-[#4b6543]",
    light: false,
    desc: "We travel to the places where the Earth still remembers. Walking in the footsteps of Mary Magdalene in the South of France, walking the Mother Line, sitting with the land, letting the ancient sites do what no retreat room can. Pilgrimage is where the body finally gets to believe what the mind already knows.",
    details: "Egypt · December 11 to 17, 2026 · South of France · May 2027",
    cta: "Learn more",
    path: "/pilgrimage",
  },
  {
    eyebrow: "Monthly membership",
    name: "Inner Library",
    icon: BookOpen,
    shade: "from-[#bad2ca] to-[#b2ccc3]",
    light: true,
    desc: "A home for my audio notes and a growing collection of teachings and practices to return to. More details coming soon.",
    details: "Audio notes · Monthly membership",
    cta: "Learn more",
    path: "/inner-library",
  },
];

export const OfferingsSection: React.FC = () => (
  <Screen id="offerings" className="bg-[#012f27] text-cream" tail>
    <div className="container mx-auto max-w-7xl px-6 sm:px-8">
      <div className="text-center mb-[clamp(1.25rem,3.5svh,3.5rem)]">
        <h2 className="screen-heading font-semibold text-cream mb-[clamp(0.75rem,2.5svh,2rem)] uppercase tracking-tight">
          LIVING THE <span className="font-serif italic text-sage tracking-normal lowercase">work.</span>
        </h2>
        <p className="screen-body font-light text-cream/70 max-w-2xl mx-auto italic tracking-wide">
          Devotional containers designed to guide you back to your body, your lineage, and your sovereign frequency.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {offerings.map((offering) => {
          const Icon = offering.icon;
          const title = offering.light ? "text-[#04332A]" : "text-cream";
          const body = offering.light ? "text-[#04332A]/85" : "text-cream/85";
          const rule = offering.light ? "border-[#04332A]/20" : "border-cream/20";
          return (
            <Link
              key={offering.name}
              to={offering.path}
              className={`premium-card group flex flex-col rounded-sm bg-gradient-to-br ${offering.shade} p-[clamp(1.75rem,4.2svh,3.25rem)] lg:min-h-[min(36rem,60svh)] ring-1 ring-white/10`}
            >
              <Icon
                aria-hidden
                strokeWidth={0.6}
                className={`absolute -bottom-14 -right-14 w-64 h-64 opacity-10 pointer-events-none transition-transform duration-1000 group-hover:-rotate-12 group-hover:scale-110 ${title}`}
              />

              <div className="relative z-10 flex flex-1 flex-col">
                <span className={`screen-optional w-12 h-12 rounded-full border flex shrink-0 items-center justify-center mb-[clamp(1rem,3svh,2rem)] ${rule} ${title}`}>
                  <Icon className="w-5 h-5" strokeWidth={1.25} />
                </span>
                <p className={`text-[10px] tracking-[0.3em] uppercase font-bold ${body}`}>{offering.eyebrow}</p>
                <h3 className={`text-3xl xl:text-4xl font-serif italic uppercase mt-3 mb-4 ${title}`}>{offering.name}</h3>
                <p className={`screen-body font-sans mb-[clamp(1rem,3svh,2.5rem)] ${body}`}>{offering.desc}</p>

                <div className={`mt-auto pt-4 border-t space-y-4 ${rule}`}>
                  <p className={`text-[10px] tracking-wider uppercase ${body}`}>{offering.details}</p>
                  <span className={`text-[10px] tracking-[0.35em] uppercase font-bold flex items-center gap-4 ${title}`}>
                    {offering.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  </Screen>
);
