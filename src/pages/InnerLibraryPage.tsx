import React from "react";
import { Compass, Flower2, Headphones, MessageCircle, PenLine, Video } from "lucide-react";
import { Button, FadeIn } from "../components/Common";
import { Hero } from "../components/Hero";
import { MailingListSection } from "../components/MailingListSection";
import { INNER_LIBRARY_CONTENTS } from "../constants/innerLibrary";
import { Screen } from "../components/Screen";

/** One icon and flat shade per item, in the order the items are listed. */
const tiles = [
  { icon: Headphones, shade: "bg-forest text-cream" },
  { icon: Flower2, shade: "bg-[#b6cfc6] text-[#04332A]" },
  { icon: Video, shade: "bg-[#4f6a47] text-cream" },
  { icon: PenLine, shade: "bg-[#d9e3d0] text-[#04332A]" },
  { icon: MessageCircle, shade: "bg-[#145040] text-cream" },
  { icon: Compass, shade: "bg-[#b6cfc6] text-[#04332A]" },
];

export const InnerLibraryPage: React.FC = () => (
  <main className="bg-paper overflow-hidden">
    <Hero
      eyebrow="Monthly membership"
      title="Inner"
      accent="library"
      text="A home for my audio notes and a growing collection of teachings and practices. More details coming soon."
      image={{ src: "/_304.jpg", alt: "Maria Amiouni" }}
      actions={
        <a href="#updates" className="contents">
          <Button variant="sage">Keep Me Updated</Button>
        </a>
      }
    />

    <Screen className="bg-cream px-6 sm:px-8 text-ink" tail>
      <div className="container mx-auto max-w-6xl">
        <FadeIn className="space-y-12">
          <h2 className="text-5xl md:text-7xl font-semibold text-center uppercase">
            Inside the <span className="font-serif italic text-forest lowercase font-light">library</span>
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {["Audio notes", ...INNER_LIBRARY_CONTENTS].map((item, i) => {
              const { icon: Icon, shade } = tiles[i % tiles.length];
              return (
                <li
                  key={item}
                  className={`premium-card rounded-sm p-8 lg:p-10 min-h-[220px] lg:min-h-[250px] flex flex-col justify-between gap-10 ${shade}`}
                >
                  <Icon
                    aria-hidden
                    strokeWidth={0.6}
                    className="absolute -bottom-10 -right-10 w-48 h-48 opacity-10 pointer-events-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-12 rounded-full border border-current/30 flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.25} />
                    </span>
                    <span className="text-4xl font-serif italic opacity-40">0{i + 1}</span>
                  </div>
                  <h3 className="relative text-2xl lg:text-3xl font-serif italic leading-tight">{item}</h3>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </Screen>

    <div id="updates">
      <MailingListSection />
    </div>
  </main>
);
