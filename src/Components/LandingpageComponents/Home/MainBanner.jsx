import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

import AdmissionOpeningNotice from "../Admission/AdmissionOpeningNotice";
import { HERO_SIZES, heroSrc, heroSrcSet } from "../../../lib/heroImage.js";

const MainBanner = ({
  className = "",
  schoolYear,
  admissionStatus,
  title,
  quote,
  backgroundImage,
  schoolStart,
}) => {
  return (
    <div className={`relative flex min-h-65 min-w-0 flex-col items-center justify-around overflow-hidden rounded-2xl bg-[#252623] px-4 py-6 text-center sm:min-h-75 sm:px-8 sm:py-7 lg:min-h-0 lg:px-14 lg:py-6 ${className}`}>
      {/* Real <img> instead of a CSS background: discoverable as the LCP
          candidate and eligible for high fetch priority. */}
      <img
        src={heroSrc(backgroundImage)}
        srcSet={heroSrcSet(backgroundImage)}
        sizes={HERO_SIZES}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(165deg, rgba(30,35,30,.40) 0%, rgba(42,42,39,.68) 50%, rgba(50,50,45,.82) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-white/5" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-3/5 -translate-x-1/2 bg-linear-to-r from-transparent via-white/30 to-transparent" />
      <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 lg:gap-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-bone/10 px-4 py-1 font-[PoppinsBold] text-2xs  tracking-widest text-white backdrop-blur-sm sm:text-[11px]">
          {admissionStatus === "open" ? (
            <span className="inline-block h-1.5 w-1.5  rounded-full bg-emerald-400" />
          ) : (
            <span className="inline-block h-1.5 w-1.5  rounded-full bg-rose-400" />
          )}
          Admission Now {admissionStatus === "open" ? "Open" : "Closed"}
        </span>

        <h1 className="max-w-145 font-[SuperJoyful] text-[22px] leading-[1.1] uppercase text-white  sm:text-3xl md:text-4xl lg:text-[34px]">
          {title}
        </h1>

        <p className="max-w-110  text-left font-[Poppins] text-xs leading-relaxed text-white/85 sm:text-sm lg:max-w-150">
          {quote}
        </p>
      </div>

      <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-1 sm:gap-6">
        <div className="flex items-center gap-2 text-2xs font-[PoppinsBold]  tracking-wide text-white/80 sm:text-[11px]">
          <CalendarDays className="h-3.5 w-3.5 opacity-70" />
          <span className="whitespace-nowrap">S.Y. {schoolYear}</span>
        </div>

        {admissionStatus === "open" && (
          <Link
            to="email-verification"
            className="group/btn inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-transparent px-5 py-2.5 text-[11px] font-[PoppinsBold] tracking-wide text-white ring-1 ring-white/40 transition-all duration-200 hover:scale-[1.03] hover:bg-parent-green hover:shadow-lg hover:shadow-parent-green/30 hover:ring-parent-green sm:text-xs"
          >
            Enroll Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        )}
        {admissionStatus !== "open" && (
          <AdmissionOpeningNotice schoolStart={schoolStart} />
        )}
      </div>
    </div>
  );
};

export default MainBanner;
