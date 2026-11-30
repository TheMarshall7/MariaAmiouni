import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { Button } from "../components/Common";
import { Hero } from "../components/Hero";
import { Screen } from "../components/Screen";
import { FloatingSpecks } from "../components/FloatingSpecks";
import { BOOKING_CALENDARS, type BookingKind } from "../constants/calendars";

export const BookingPage: React.FC = () => {
  const { kind } = useParams();
  const calendarId = BOOKING_CALENDARS[kind as BookingKind] ?? BOOKING_CALENDARS.general;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <main className="bg-paper overflow-hidden">
      <Hero
        eyebrow="45 minute free discovery call"
        title="Book a"
        accent="time with Maria."
        quote={'"A space held in truth, where your evolution is witnessed and your becoming is honored."'}
        text="45 minutes · complimentary. Clarify your path and next steps, with no obligation."
        backdrop={<FloatingSpecks tone="light" count={76} spread={32} />}
        actions={
          <a href="#calendar" className="contents">
            <Button variant="sage">Choose a Time</Button>
          </a>
        }
        footer={
          <a href="#calendar" aria-label="Scroll to the calendar" className="scroll-hint text-cream/45 hover:text-cream">
            <ChevronDown className="w-5 h-5" strokeWidth={1} />
          </a>
        }
      />

      <Screen id="calendar" className="bg-forest px-4 sm:px-8" tail>
        <div className="container relative z-10 mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-sm bg-white shadow-2xl">
            <iframe
              key={calendarId}
              src={`https://api.leadconnectorhq.com/widget/booking/${calendarId}`}
              id={`${calendarId}_1774315097817`}
              title="45 minute free discovery call. Book with Maria Amiouni"
              className="block w-full bg-white"
              style={{ border: "none", overflow: "hidden", minHeight: "680px" }}
              scrolling="no"
            />
          </div>
        </div>
        {/* Kept after the calendar in the markup so the screen fitting measures the calendar. */}
        <FloatingSpecks tone="light" count={90} spread={22} />
      </Screen>

      <section className="bg-cream py-24 md:py-28 px-6 sm:px-8 text-center">
        <div className="container mx-auto flex max-w-3xl flex-col items-center">
          <p className="text-3xl md:text-5xl font-serif italic text-forest leading-snug text-balance">
            Can't find a suitable time?
          </p>
          <div aria-hidden className="my-7 h-px w-16 bg-forest/25" />
          <p className="text-lg font-light text-ink/75">Reach out directly at</p>
          <a
            href="mailto:mariaamiouni@gmail.com"
            className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-sm bg-forest px-5 sm:px-8 py-4 text-cream transition-colors duration-500 hover:bg-ink"
          >
            <Mail aria-hidden className="w-4 h-4 shrink-0 text-sage" strokeWidth={1.25} />
            <span className="break-all text-sm sm:text-base tracking-[0.08em]">mariaamiouni@gmail.com</span>
            <ArrowRight
              aria-hidden
              className="hidden sm:block w-4 h-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1"
              strokeWidth={1.25}
            />
          </a>
        </div>
      </section>
    </main>
  );
};
