import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  BookOpenCheck,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  SmilePlus,
} from "lucide-react";

const REASON_ICONS = [
  HeartHandshake,
  BookOpenCheck,
  ShieldCheck,
  SmilePlus,
  Lightbulb,
];

const ReasonCard = ({ reason, index, compact = false }) => {
  const Icon = REASON_ICONS[index % REASON_ICONS.length];

  return (
    <div
      data-reason-card
      className={`group flex w-70 max-w-[calc(100vw-2.5rem)] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-2xl border border-parent-accent/25 bg-bone px-5 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:bg-parent-pale/60 hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)] sm:w-[45vw] lg:max-w-none lg:flex-row lg:justify-start lg:text-left lg:px-7 ${
        compact ? "lg:w-full" : "lg:w-[calc((100%-2.5rem)/3)]"
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-parent-green text-bone transition-colors group-hover:bg-parent-accent">
        <Icon aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={2.2} />
      </span>
      <p className="min-w-0 flex-1 font-[Poppins] text-xs leading-relaxed text-parent-green/80 transition-colors group-hover:text-parent-green sm:text-sm">
        {reason}
      </p>
    </div>
  );
};

const SectionHeading = ({ id, children }) => (
  <div className="relative z-10 flex flex-col items-center gap-3">
    <span className="h-1 w-12 rounded-full bg-parent-green" />
    <h2
      id={id}
      className="text-center font-[SuperJoyful] uppercase text-xl leading-tight text-parent-green sm:text-2xl md:text-3xl"
    >
      {children}
    </h2>
    <span className="h-px w-24 bg-parent-accent/30" />
  </div>
);

const WhyChooseUs = ({ title, reasons = [], videoTitle, videoSrc }) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getStep = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return 0;
    const cards = el.querySelectorAll("[data-reason-card]");
    if (cards.length < 2) return 0;
    return cards[1].offsetLeft - cards[0].offsetLeft;
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getStep();
    if (!step) return;
    const index = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(index, reasons.length - 1));
  }, [getStep, reasons.length]);

  const scrollToCard = useCallback((index) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getStep();
    if (!step) return;
    el.scrollTo({ left: index * step, behavior: "smooth" });
  }, [getStep]);

  useLayoutEffect(() => {
    handleScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [handleScroll]);

  const hasVideo = Boolean(videoSrc);
  const correctedVideoTitle = videoTitle?.replace(/\bHYMM\b/gi, "HYMN");

  return (
    <div className="relative isolate w-full overflow-hidden bg-egg px-5 py-12 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-36 border-parent-green/5"
      />

      <div
        className={`relative z-10 mx-auto grid min-w-0 w-full grid-cols-1 gap-8 py-7 sm:py-8 ${
          hasVideo
            ? "max-w-7xl lg:grid-cols-2 lg:items-start"
            : "max-w-240"
        }`}
      >
        {hasVideo && (
          <section
            aria-labelledby="gca-hymn-title"
            className="flex min-w-0 w-full flex-col items-center gap-4"
          >
            <SectionHeading id="gca-hymn-title">
              {correctedVideoTitle}
            </SectionHeading>

            <div className="min-w-0 w-full overflow-hidden rounded-2xl bg-parent-green/5 shadow-[0_18px_40px_rgba(47,107,69,0.16)]">
              <video
                aria-labelledby="gca-hymn-title"
                className="aspect-video w-full object-cover"
                controls
                preload="none"
                src={videoSrc}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </section>
        )}

        <section
          aria-labelledby="why-choose-us-title"
          className={`flex min-w-0 w-full flex-col items-center gap-4 ${
            hasVideo ? "lg:border-l lg:border-parent-accent/25 lg:pl-8" : ""
          }`}
        >
          <SectionHeading id="why-choose-us-title">{title}</SectionHeading>

          <div
            ref={scrollRef}
            className="flex min-w-0 w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth no-scrollbar sm:gap-5 lg:hidden"
          >
            {reasons.map((reason, index) => (
              <ReasonCard
                key={index}
                reason={reason}
                index={index}
                compact={hasVideo}
              />
            ))}
          </div>

          <div
            className={
              hasVideo
                ? "thin-scrollbar hidden min-w-0 w-full gap-5 lg:aspect-video lg:grid lg:grid-cols-2 lg:content-start lg:overflow-y-auto lg:px-1 lg:py-2"
                : "hidden min-w-0 w-full flex-wrap justify-center gap-5 lg:flex"
            }
          >
            {reasons.map((reason, index) => (
              <ReasonCard
                key={index}
                reason={reason}
                index={index}
                compact={hasVideo}
              />
            ))}
          </div>

          {reasons.length > 1 && (
            <div
              className="flex items-center gap-2 lg:hidden"
              aria-label="Why choose us slides"
            >
              {reasons.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => scrollToCard(index)}
                  aria-label={`Go to reason ${index + 1}`}
                  className={`flex h-6 items-center rounded-full transition-all duration-300 before:h-2 before:rounded-full before:transition-all ${index === activeIndex ? "w-6 before:w-6 before:bg-parent-green" : "w-6 before:w-2 before:bg-parent-green/25 hover:before:bg-parent-green/60"}`}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default WhyChooseUs;
