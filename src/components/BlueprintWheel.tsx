import React from "react";

/** Label positions around the ring. Side labels stay inside the frame so nothing is clipped. */
const labels = [
  { name: "Energy Type", position: "top-[6%] left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { name: "Profile Type", position: "top-[24%] right-0" },
  { name: "Strategy", position: "bottom-[24%] right-0" },
  { name: "Incarnation Cross", position: "bottom-[6%] left-1/2 -translate-x-1/2 translate-y-1/2" },
  { name: "Authority", position: "bottom-[24%] left-0" },
  { name: "Environment", position: "top-[24%] left-0" },
];

export const BlueprintWheel: React.FC = () => (
  <div className="relative aspect-square w-full max-w-[32rem] mx-auto">
    {/* A single hairline ring */}
    <div aria-hidden className="absolute inset-[6%] rounded-full border border-forest/20" />

    {/* Portrait */}
    <div className="absolute inset-[15%] rounded-full overflow-hidden">
      <img
        src="/_273.jpg"
        alt="Maria Amiouni"
        className="w-full h-full object-cover object-[40%_top] grayscale-[30%] transition-all duration-[1.5s] hover:grayscale-0"
        loading="lazy"
      />
    </div>

    {labels.map((label) => (
      <span
        key={label.name}
        className={`absolute ${label.position} z-10 whitespace-nowrap rounded-sm bg-paper/95 text-forest border border-forest/15 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.3em] uppercase font-semibold`}
      >
        {label.name}
      </span>
    ))}
  </div>
);
