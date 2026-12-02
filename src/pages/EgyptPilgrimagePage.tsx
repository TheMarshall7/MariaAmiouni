import React, { useState } from "react";
import { Check, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, FadeIn } from "../components/Common";
import { Hero } from "../components/Hero";
import { Screen } from "../components/Screen";
import { AboutMaria } from "../components/AboutMaria";
import { FloatingSpecks } from "../components/FloatingSpecks";
import { ItineraryExplorer } from "../components/ItineraryExplorer";
import {
  EGYPT_BOOKING_URL,
  EGYPT_FACTS,
  EGYPT_GALLERY,
  EGYPT_INCLUDED,
  EGYPT_NOT_INCLUDED,
  EGYPT_ROUTE,
  EGYPT_STAYS,
} from "../constants/egyptPilgrimage";

const BookingButtons: React.FC<{ onDark?: boolean }> = ({ onDark }) => (
  <>
    <a href={EGYPT_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="contents">
      <Button variant={onDark ? "sage" : "primary"}>Reserve Your Place</Button>
    </a>
    <Link to="/booking/pilgrimage" className="contents">
      <Button variant="outline" className={onDark ? "!border-white !text-white hover:!bg-white hover:!text-forest" : ""}>
        Book a Call
      </Button>
    </Link>
  </>
);

/** A place to stay, with its photos: tap a thumbnail to see it larger. */
const StayCard: React.FC<{ stay: (typeof EGYPT_STAYS)[number] }> = ({ stay }) => {
  const [active, setActive] = useState(stay.photos[0]);

  return (
    <div className="flex flex-col overflow-hidden rounded-sm bg-forest text-cream">
      <div className="aspect-[16/10] overflow-hidden">
        <img key={active} src={`/egypt/${active}.jpg`} alt={stay.name} loading="lazy" className="day-enter w-full h-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.35em] uppercase font-bold text-sage">{stay.nights}</p>
          <h3 className="text-3xl lg:text-4xl font-serif italic leading-[1.1]">{stay.name}</h3>
          <p className="font-light text-cream/85">{stay.kind}</p>
          <p className="text-[10px] tracking-[0.3em] uppercase font-semibold text-cream/60">{stay.meals}</p>
        </div>
        <div className="mt-auto flex gap-2">
          {stay.photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              aria-label={`${stay.name}, photo ${i + 1}`}
              aria-pressed={photo === active}
              onClick={() => setActive(photo)}
              className={`!p-0 h-12 w-16 cursor-pointer overflow-hidden rounded-sm border transition-opacity ${
                photo === active ? "border-sage" : "border-transparent opacity-55 hover:opacity-100"
              }`}
            >
              <img src={`/egypt/${photo}.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const EgyptPilgrimagePage: React.FC = () => (
  <main className="bg-paper overflow-hidden">
    <Hero
      eyebrow="Sacred Travel · December 11 to 17, 2026"
      title="Pilgrimage"
      accent="Egypt"
      quote={'"Pilgrimage is where the body finally gets to believe what the mind already knows."'}
      text="A pilgrimage through the Mother of the World, from the Great Pyramid to the temples of the Nile."
      image={{ src: "/egypt/maria.jpg", alt: "Maria Amiouni", desktopSrc: "/egypt/maria-tall.jpg" }}
      actions={<BookingButtons onDark />}
    />

    {/* OVERVIEW */}
    <Screen className="bg-cream px-6 sm:px-8 text-ink">
      <div className="container mx-auto max-w-6xl relative z-10">
        <FadeIn className="flex flex-col gap-[clamp(2rem,6svh,4.5rem)]">
          <div className="grid lg:grid-cols-[5fr_6fr] gap-8 lg:gap-20 items-start">
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-semibold uppercase leading-[1.02] text-center lg:text-left">
              <span className="block">Through the</span>
              <span className="block font-serif italic text-forest lowercase font-light text-balance">mother of the world</span>
            </h2>
            <div className="space-y-5 text-lg font-light leading-relaxed text-ink/85 text-pretty lg:pt-2">
              <p>
                Join Maria Amiouni on a journey through Egypt's most sacred landscapes. From the Great Pyramids and
                ancient temples to the timeless Nile, this pilgrimage is designed to deepen your connection with history,
                spirit and yourself.
              </p>
              <p>
                More than a trip, it is an invitation to experience Egypt as a living source of wisdom, wonder and
                transformation, with space for reflection and connection along the way.
              </p>
            </div>
          </div>

          <div className="rounded-sm bg-white/70 ring-1 ring-forest/10 shadow-[0_30px_70px_-45px_rgba(2,69,59,0.45)]">
            {/* The route */}
            <ol className="relative grid md:grid-cols-3 gap-8 md:gap-6 px-6 pt-10 pb-8 text-center">
              <span aria-hidden className="hidden md:block absolute top-[calc(2.5rem+7px)] left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-forest/10 via-forest/35 to-forest/10" />
              {EGYPT_ROUTE.map((stop) => (
                <li key={stop.city} className="group relative flex flex-col items-center gap-3">
                  <span aria-hidden className="w-[15px] h-[15px] rounded-full border border-forest bg-cream flex items-center justify-center transition-transform duration-500 group-hover:scale-125">
                    <span className="w-[5px] h-[5px] rounded-full bg-forest" />
                  </span>
                  <span className="text-3xl md:text-4xl font-serif italic text-forest">{stop.city}</span>
                  <span className="text-[10px] tracking-[0.3em] uppercase font-semibold text-ink/55">{stop.note}</span>
                </li>
              ))}
            </ol>

            <dl className="grid grid-cols-2 md:grid-cols-4 border-t border-forest/10">
              {EGYPT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="px-4 py-6 text-center border-forest/10 [&:nth-child(2n)]:border-l md:border-l md:first:border-l-0 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0 transition-colors duration-500 hover:bg-forest/[0.04]"
                >
                  <dt className="text-[10px] tracking-[0.3em] uppercase font-bold text-ink/50 mb-2">{fact.label}</dt>
                  <dd className="text-lg lg:text-2xl font-serif italic text-forest whitespace-nowrap">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </div>
      <FloatingSpecks count={32} spread={10} />
    </Screen>

    {/* PHOTOS */}
    <Screen className="bg-white px-4 sm:px-8" tail>
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {EGYPT_GALLERY.map((photo) => (
            <div key={photo.src} className="group aspect-[4/5] md:aspect-[6/5] overflow-hidden rounded-sm">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1.6s] group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </Screen>

    {/* ITINERARY */}
    <Screen id="itinerary" className="bg-forest px-6 sm:px-8 text-cream" tail>
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl md:text-7xl font-semibold uppercase text-center mb-10">
          The <span className="font-serif italic text-sage lowercase font-light">journey.</span>
        </h2>
        <ItineraryExplorer />
      </div>
    </Screen>

    {/* STAY */}
    <Screen className="bg-cream px-6 sm:px-8 text-ink" tail>
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl md:text-7xl font-semibold uppercase text-center mb-12">
          Your <span className="font-serif italic text-forest lowercase font-light">stay.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {EGYPT_STAYS.map((stay) => (
            <StayCard key={stay.name} stay={stay} />
          ))}
        </div>
      </div>
    </Screen>

    <AboutMaria
      title={
        <>
          YOUR <br className="lg:hidden" />
          <span className="font-serif italic text-forest">host</span>
        </>
      }
      image="/egypt/maria-portrait.jpg"
      condensed
    />

    {/* INCLUSIONS AND BOOKING */}
    <Screen className="bg-cream px-6 sm:px-8 text-ink" tail>
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[7fr_5fr] gap-5 items-stretch">
          <div className="rounded-sm bg-white border border-forest/10 p-8 lg:p-12 space-y-10">
            {[
              { title: "What's included", items: EGYPT_INCLUDED, Icon: Check },
              { title: "Not included", items: EGYPT_NOT_INCLUDED, Icon: Minus },
            ].map(({ title, items, Icon }) => (
              <div key={title}>
                <h3 className="text-3xl font-serif italic text-forest mb-5">{title}</h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-4 font-light leading-relaxed text-ink/85">
                      <Icon aria-hidden className="w-4 h-4 text-forest shrink-0 mt-1" strokeWidth={1.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-sm bg-forest text-cream p-8 lg:p-12 flex flex-col items-center justify-center text-center gap-8">
            <FloatingSpecks tone="light" count={24} spread={22} />
            <h2 className="relative text-4xl xl:text-5xl font-semibold uppercase whitespace-nowrap">
              Walk with <span className="font-serif italic text-sage lowercase font-light block">us.</span>
            </h2>
            <div className="relative">
              <p className="text-[10px] tracking-[0.35em] uppercase font-bold text-cream/60">From</p>
              <p className="text-5xl font-serif italic mt-3">€4,490</p>
              <p className="font-light text-cream/75 mt-3">December 11 to 17, 2026 · Tax included</p>
            </div>
            <div className="relative flex flex-col gap-3 w-full max-w-xs [&_button]:w-full">
              <BookingButtons onDark />
            </div>
          </div>
        </div>
      </div>
    </Screen>
  </main>
);
