import { Link } from "react-router-dom";

const SideBanner = ({
  image,
  title,
  subtitle,
  icon: Icon,
  to,
  tilt = "rotate-0",
  hoverTilt = "hover:rotate-3",
}) => {
  const renderContent = (gradient) => (
    <>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-linear-to-b transition-opacity duration-300 group-hover:opacity-75"
        style={{ backgroundImage: gradient }}
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-1.5 px-2 py-3 text-center sm:gap-2 sm:px-4 lg:gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-swamp-green/25 backdrop-blur-md transition-colors duration-300 group-hover:bg-swamp-green/40 sm:h-10 sm:w-10 lg:h-12 lg:w-12 lg:rounded-2xl">
          {Icon && <Icon className="h-5 w-5 text-white lg:h-6 lg:w-6" strokeWidth={1.5} />}
        </div>
        <span className="font-[SuperJoyful] text-sm uppercase tracking-wide text-white drop-shadow-lg sm:text-base lg:text-2xl">
          {title}
        </span>

        <span className="text-[9px] font-[PoppinsBold] uppercase tracking-widest text-white/70 sm:text-2xs">
          {subtitle}
        </span>

        <span className="hidden text-2xs font-[PoppinsBold] uppercase tracking-widest text-white/70 transition-colors duration-300 group-hover:text-white lg:mt-1 lg:block">
          View
        </span>
      </div>
    </>
  );

  const className = `group order-last relative flex min-h-28 min-w-0 overflow-hidden rounded-xl transition duration-300 hover:z-10 hover:shadow-[0_14px_30px_rgba(12,36,35,0.35)] sm:min-h-32 lg:order-0 lg:min-h-0 lg:rounded-2xl ${tilt} ${hoverTilt}`;

  if (to) {
    return (
      <Link
        to={to}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={className}
      >
        {renderContent(
          "linear-gradient(180deg, rgba(20,30,29,.50), rgba(20,30,29,.55))",
        )}
      </Link>
    );
  }

  return (
    <div className={className}>
      {renderContent(
        "linear-gradient(180deg, rgba(20,30,29,.15), rgba(20,30,29,.55))",
      )}
    </div>
  );
};

export default SideBanner;
