import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const LandingPageHeader = ({ title, backTo = "/" }) => (
  <div className="flex w-full items-center justify-between gap-4">
    <h1 className="min-w-0 flex-1 font-[PoppinsBold] text-lg uppercase leading-tight text-parent-green sm:text-3xl lg:text-4xl">
      {title}
    </h1>

    <Link
      to={backTo}
      aria-label={`Back from ${title}`}
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-parent-accent/25 bg-bone px-3 py-2 font-[PoppinsBold] text-[11px] uppercase tracking-wide text-parent-green transition hover:border-parent-green hover:bg-parent-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-parent-green sm:px-4 sm:text-xs"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={2} />
      Back
    </Link>
  </div>
);

export default LandingPageHeader;
