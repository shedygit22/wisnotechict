"use client";

import * as React from "react";

const SLIDES = [
  { src: "/images/hero/hero-01.jpg", alt: "Student programming on a laptop at a home desk", label: "Learn by building" },
  { src: "/images/hero/hero-02.jpg", alt: "Tutor teaching tech students in a classroom", label: "Live, instructor-led sessions" },
  { src: "/images/hero/hero-03.jpg", alt: "Student coding on a laptop in a library", label: "Focused, hands-on practice" },
  { src: "/images/hero/hero-04.jpg", alt: "Students learning together around laptops", label: "Collaborative classrooms" },
  { src: "/images/hero/hero-05.jpg", alt: "Students collaborating on a group tech project", label: "Team projects" },
  { src: "/images/hero/hero-06.jpg", alt: "Tutor guiding students through a project", label: "Guided by mentors" },
  { src: "/images/hero/hero-07.jpg", alt: "Student coding at a desk with a second monitor", label: "Deep-focus coding" },
  { src: "/images/hero/hero-08.jpg", alt: "Students presenting and discussing their work", label: "Learn together, build together" },
  { src: "/images/hero/hero-09.jpg", alt: "Student writing code on a laptop at home", label: "Build your portfolio" },
];

const AUTOPLAY_MS = 5200;

export function HeroSlider() {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const touchStartXRef = React.useRef<number | null>(null);
  const count = SLIDES.length;

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = React.useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  );
  const next = React.useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = React.useCallback(() => goTo(index - 1), [goTo, index]);

  React.useEffect(() => {
    if (paused || reducedMotion) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reducedMotion, count]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) next();
    else prev();
  };

  const current = SLIDES[index];

  return (
    <>
      {/* Slide stack */}
      <div
        className="absolute inset-0 overflow-hidden"
        aria-hidden="true"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-out"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            <img
              src={slide.src}
              alt=""
              className={`h-full w-full object-cover object-center ${
                i === index && !reducedMotion ? "hero-kenburns" : ""
              }`}
              loading={i === 0 ? "eager" : "lazy"}
              width={1920}
              height={1080}
            />
          </div>
        ))}
      </div>

      {/* Controls */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 px-5 pb-7 sm:px-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          key={current.src}
          className="voice-fade-up pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/35 px-4 py-2 backdrop-blur-md"
        >
          <span className="font-display text-xs font-bold text-[#BFFF3C]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-white/25" aria-hidden="true" />
          <span className="text-xs font-medium text-white/85">{current.label}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          <div className="mr-1 hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${slide.label}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-9 bg-[#BFFF3C]" : "w-4 bg-white/35 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:border-[#BFFF3C] hover:bg-[#BFFF3C] hover:text-black"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:border-[#BFFF3C] hover:bg-[#BFFF3C] hover:text-black"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

export default HeroSlider;
