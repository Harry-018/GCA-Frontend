import { useEffect, useRef, useState } from "react";

import { optimizeCloudinaryImage } from "../../../lib/cloudinary.js";

const FALLBACK_IMAGE = "/image/nursery.webp";
const COLLAPSED_HEIGHT = 600;

const CARD_STYLES = [
  "-rotate-2 lg:translate-y-3",
  "rotate-1 lg:-translate-y-2",
  "-rotate-1 lg:translate-y-5",
  "rotate-2 lg:-translate-y-4",
  "rotate-1 lg:translate-y-2",
  "-rotate-2 lg:-translate-y-1",
];

const ActivityPhoto = ({ activity, index }) => {
  const image = optimizeCloudinaryImage(
    activity.activity_image || FALLBACK_IMAGE,
    800,
  );

  return (
    <figure
      className={`group relative flex h-85 w-85 max-w-[86vw] shrink-0 snap-center flex-col bg-[#fdfcf9] p-3 pb-4 shadow-[0_18px_35px_rgba(12,36,35,0.18)] ring-1 ring-black/5 transition duration-300 hover:z-10 hover:rotate-0 hover:translate-y-0 hover:shadow-[0_24px_45px_rgba(12,36,35,0.24)] sm:w-90 lg:w-77.5 xl:w-75 ${CARD_STYLES[index % CARD_STYLES.length]}`}
    >
      <div className="h-[72%] min-h-0 w-full overflow-hidden rounded-sm bg-[#252623]">
        <img
          src={image}
          alt={activity.activity_title || "Children activity"}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <figcaption className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-2 pt-2 text-center">
        <span className="font-[PoppinsBold] text-xs leading-none tracking-[0.2em] text-lime-dark uppercase">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="line-clamp-1 font-[PoppinsBold] text-sm leading-tight text-parent-green sm:text-base">
          {activity.activity_title}
        </h3>
        <p className="line-clamp-2 text-[11px] leading-tight text-neutral-600 sm:text-xs">
          {activity.activity_description}
        </p>
      </figcaption>
    </figure>
  );
};

const Activities = ({ title, activities = [] }) => {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [contentHeight, setContentHeight] = useState(COLLAPSED_HEIGHT);
  const galleryRef = useRef(null);

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) return undefined;

    const measure = () => {
      const fullHeight = gallery.scrollHeight;

      setContentHeight(fullHeight);
      setCanExpand(fullHeight > COLLAPSED_HEIGHT);
    };

    // Defer the first read until layout is settled, then keep re-measuring so
    // the button appears even if the gallery mounts inside a hidden container
    // or the cards reflow when the viewport changes.
    const frame = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);

    observer.observe(gallery);
    if (gallery.firstElementChild) {
      observer.observe(gallery.firstElementChild);
    }

    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [activities.length]);

  if (!activities.length) return null;

  return (
    <section
      aria-labelledby="children-activities-title"
      className="min-h-165 w-full bg-egg px-5 py-12 sm:min-h-175 sm:px-10 sm:py-16 lg:min-h-237.5"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex w-full flex-col items-center gap-3 text-center">
          <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.2em] text-lime-dark">
            Learn · Play · Grow
          </span>
          <h2
            id="children-activities-title"
            className="text-center font-[SuperJoyful] uppercase text-lg leading-tight text-parent-green sm:text-xl md:text-4xl"
          >
            {title}
          </h2>
          <span className="h-1 w-12 rounded-full bg-lime-dark/70" />
        </div>

        {/* Phone: swipeable row of photo prints. */}
        <div className="no-scrollbar -mx-5 overflow-x-auto px-5 pb-12 pt-10 sm:-mx-10 sm:px-20 lg:hidden">
          <div className="mx-auto flex w-max snap-x snap-mandatory gap-4">
            {activities.map((activity, index) => (
              <ActivityPhoto
                key={activity.activity_id ?? index}
                activity={activity}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Desktop: scattered, slightly rotated photo prints. */}
        <div className="relative hidden lg:-mx-10 lg:block xl:mx-0">
          <div
            ref={galleryRef}
            data-activity-gallery
            className="overflow-hidden py-20 transition-[max-height] duration-700 ease-in-out xl:-mx-8 xl:px-8"
            style={{
              maxHeight: `${expanded ? contentHeight : COLLAPSED_HEIGHT}px`,
            }}
          >
            <div
              data-activity-cards
              className="flex flex-wrap items-start justify-center gap-4 lg:gap-2 xl:gap-4"
            >
              {activities.map((activity, index) => (
                <ActivityPhoto
                  key={activity.activity_id ?? index}
                  activity={activity}
                  index={index}
                />
              ))}
            </div>
          </div>

          {canExpand && !expanded && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-egg via-egg/80 to-transparent" />
          )}
        </div>

        {canExpand && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="rounded-full bg-parent-green px-7 py-2 font-[PoppinsBold] text-xs tracking-wide text-white transition hover:bg-parent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-parent-green"
            >
              {expanded ? "See Less" : "See More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Activities;
