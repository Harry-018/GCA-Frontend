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

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-swamp-green/25 backdrop-blur-md transition-colors duration-300 group-hover:bg-swamp-green/40">
          {Icon && <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />}
        </div>
        <span className="font-[SuperJoyful] text-xl  uppercase tracking-wide text-white drop-shadow-lg sm:text-2xl">
          {title}
        </span>

        <span className="text-2xs font-[PoppinsBold] uppercase tracking-widest text-white/70">
          {subtitle}
        </span>

        <span className="mt-1 text-2xs font-[PoppinsBold] uppercase tracking-widest text-white/70 transition-colors duration-300 group-hover:text-white">
          View
        </span>
      </div>
    </>
  );

  const className = `group relative hidden overflow-hidden rounded-2xl transition duration-300 hover:z-10 hover:shadow-[0_14px_30px_rgba(12,36,35,0.35)] lg:flex ${tilt} ${hoverTilt}`;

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
