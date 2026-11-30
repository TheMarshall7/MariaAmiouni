import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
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

      <Screen id="calendar" className="bg-forest px-4 sm:px-8 border-t border-cream/10">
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

      <section className="bg-paper py-24 px-8 text-center border-t border-ink/5">
        <div className="container mx-auto max-w-xl">
          <p className="text-ink/50 font-light italic text-sm">
            Can't find a suitable time? Reach out directly at{" "}
            <a href="mailto:mariaamiouni@gmail.com" className="text-forest hover:underline font-semibold font-serif not-italic">
              mariaamiouni@gmail.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
};
