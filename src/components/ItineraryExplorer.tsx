import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EGYPT_ITINERARY } from "../constants/egyptPilgrimage";

/** One day at a time, so the journey reads easily and fits on a single screen. */
export const ItineraryExplorer: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = EGYPT_ITINERARY[active];
  const last = EGYPT_ITINERARY.length - 1;

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + EGYPT_ITINERARY.length) % EGYPT_ITINERARY.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Itinerary days"
        onKeyDown={onKeyDown}
        className="grid grid-cols-4 lg:grid-cols-8 border-t border-cream/15"
      >
        {EGYPT_ITINERARY.map((day, i) => (
          <button
            key={day.day}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`day-tab-${i}`}
            aria-selected={i === active}
            aria-controls="day-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative cursor-pointer py-5 text-center transition-colors duration-500 ${
              i === active ? "text-cream" : "text-cream/45 hover:text-cream/80"
            }`}
          >
            <span
              aria-hidden
              className={`absolute -top-px inset-x-0 h-px transition-colors duration-500 ${
                i === active ? "bg-sage" : "bg-transparent"
              }`}
            />
            <span className="block text-[9px] tracking-[0.25em] uppercase font-bold">
              {day.day === "Optional" ? "Extra" : day.day}
            </span>
            <span className="block text-lg md:text-xl font-serif italic mt-2">{day.date.split(", ")[1]}</span>
          </button>
        ))}
      </div>

      <div
        id="day-panel"
        role="tabpanel"
        aria-labelledby={`day-tab-${active}`}
        className="mt-6 rounded-sm overflow-hidden bg-cream text-ink flex"
      >
          <div key={active} className="day-enter grid w-full md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px]">
              <img src={stop.image.src} alt={stop.image.alt} className="absolute inset-0 w-full h-full object-cover" />
            </div>

            <div className="flex flex-col justify-center gap-6 p-8 md:p-12 min-h-[470px] md:min-h-0">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase font-bold text-forest/70">
                {stop.day} · {stop.date}
              </p>
              <h3 className="text-4xl md:text-5xl font-serif italic text-forest leading-[1.1] text-balance mt-4">
                {stop.title}
              </h3>
              <p className="text-[11px] tracking-[0.35em] uppercase font-semibold text-ink/55 mt-4">{stop.place}</p>
            </div>

            <ul className="border-t border-forest/15">
              {stop.moments.map((moment) => (
                <li
                  key={moment}
                  className="border-b border-forest/15 py-3 last:border-b-0 text-base md:text-lg font-light leading-relaxed text-ink/85"
                >
                  {moment}
                </li>
              ))}
            </ul>
            </div>
          </div>
      </div>

      <div className="flex justify-center gap-3 mt-8">
        {[
          { label: "Previous day", to: active - 1, disabled: active === 0, Icon: ArrowLeft },
          { label: "Next day", to: active + 1, disabled: active === last, Icon: ArrowRight },
        ].map(({ label, to, disabled, Icon }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={() => setActive(to)}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-sm border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-forest disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-cream"
          >
            <Icon className="w-4 h-4" strokeWidth={1.25} />
          </button>
        ))}
      </div>
    </div>
  );
};
