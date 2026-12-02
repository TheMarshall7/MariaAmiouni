import React, { useLayoutEffect, useRef } from "react";

/** Never shrink content further than this, so text stays readable. */
const MIN_ZOOM = 0.6;

type ScreenProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Extends the background below the content, beyond one screen. */
  tail?: boolean;
};

/**
 * A section that fills one screen. On desktop, content that is taller than the
 * screen is scaled down to fit. Phones and tablets scroll naturally instead.
 */
export const Screen: React.FC<ScreenProps> = ({ children, className = "", id, tail }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Gently reveal the section as it scrolls into view.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    content.classList.add("reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          content.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Measure the real content, skipping decorative layers that are absolutely positioned.
    const inner = ([...content.children] as HTMLElement[]).find((el) => getComputedStyle(el).position !== "absolute") ?? null;
    let fittedHeight = 0;

    const fit = () => {
      content.style.zoom = "";
      fittedHeight = inner?.offsetHeight ?? 0;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      const style = getComputedStyle(section);
      const available = window.innerHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      let zoom = 1;
      // Scaling changes how text wraps, so measure a few times.
      for (let pass = 0; pass < 4; pass++) {
        const height = content.getBoundingClientRect().height;
        if (height <= available + 1 || zoom <= MIN_ZOOM) break;
        zoom = Math.max(MIN_ZOOM, zoom * (available / height));
        content.style.zoom = String(zoom);
      }
      fittedHeight = inner?.offsetHeight ?? 0;
    };

    fit();
    // Embedded calendars and forms can grow after the page has loaded.
    const observer = new ResizeObserver(() => {
      if (inner && Math.abs(inner.offsetHeight - fittedHeight) > 4) fit();
    });
    if (inner) observer.observe(inner);
    const timers = [window.setTimeout(fit, 400), window.setTimeout(fit, 1500)];
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    content.addEventListener("load", fit, true); // images and embeds
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", fit);
      content.removeEventListener("load", fit, true);
    };
  }, []);

  return (
    <section ref={sectionRef} id={id} className={`screen-section relative ${className}`}>
      <div ref={contentRef} className="w-full">
        {children}
      </div>
      {tail && <div aria-hidden className="screen-tail" />}
    </section>
  );
};
