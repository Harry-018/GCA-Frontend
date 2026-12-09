const ACADEMIC_TILTS = [
  "-rotate-3",
  "rotate-2",
  "-rotate-2",
  "rotate-3",
  "-rotate-1",
  "rotate-2",
];

const AcademicCard = ({ card, image, index = 0 }) => {
  const tilt = ACADEMIC_TILTS[index % ACADEMIC_TILTS.length];

  return (
    <div
      className={`group relative h-80 w-full shrink-0 snap-center overflow-hidden rounded-2xl bg-[#252623] p-5 text-bone inset-shadow-med transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 hover:shadow-[0_14px_30px_rgba(12,36,35,0.3)] ${tilt} lg:h-90 lg:w-full`}
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-egg-dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_0_0_1px_rgba(255,255,255,0.12),inset_0_-28px_40px_rgba(0,0,0,0.28)]"
      />

      <div className="relative z-10 flex h-full flex-col justify-end gap-y-2">
        <span className="inline-block w-fit rounded-full bg-swamp-green/40 px-3 py-1 text-xs backdrop-blur-sm transition-all duration-300 group-hover:px-2 group-hover:py-0.5 group-hover:text-[10px] lg:text-sm lg:group-hover:text-[11px]">
          {card.ages} Years Old
        </span>

        <h2 className="font-[PoppinsBold] text-lg leading-tight transition-all duration-300 group-hover:text-base lg:text-2xl lg:group-hover:text-xl">
          {card.program}
        </h2>

        <p className="max-h-0 overflow-hidden text-xs text-bone/85 opacity-0 transition-all duration-300 ease-in-out group-hover:max-h-32 group-hover:opacity-100 lg:text-sm">
          {card.description}
        </p>
      </div>
    </div>
  );
};

export default AcademicCard;
