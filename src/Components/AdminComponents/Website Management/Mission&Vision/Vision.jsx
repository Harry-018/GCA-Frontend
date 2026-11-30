const Vision = ({
  image = "/image/nut.webp",
  overlay = "/image/123.webp",
  label = "Our Vision",
  title = "Teach with Love, Faith, and Excellence",
  description = "",
  onEdit,
}) => {
  return (
    <section className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[#0c2423] px-4 pb-8 pt-12 shadow-[0_8px_20px_rgba(47,107,69,0.12)] sm:px-6 lg:px-6">
      <button
        type="button"
        onClick={onEdit}
        className="absolute right-4 top-4 z-30 rounded-xl bg-white/15 px-4 py-2 text-xs font-[PoppinsBold] text-white ring-1 ring-white/25 transition hover:bg-white/25"
      >
        Edit
      </button>

      <div className="mx-auto grid w-full max-w-xl grid-cols-1 items-center gap-4">
        <div className="relative mx-auto w-full max-w-sm py-4">
          <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-swamp-green/30 sm:-left-14 sm:-top-14 sm:h-60 sm:w-60" />
          <div className="absolute -right-2 top-8 h-[calc(100%-2rem)] w-[calc(85%+1rem)] rounded-[4rem] border border-bone/25 sm:-right-4 sm:top-10 sm:rounded-[5rem]" />

          <div className="relative z-10 mb-8 mr-10 aspect-[1.45/1] w-[85%] overflow-hidden rounded-[3.5rem] border-8 border-white shadow-[0_12px_24px_rgba(19,50,21,0.18)] sm:mb-10 sm:rounded-[4.5rem]">
            <img
              src={image}
              alt="Children learning together"
              className="h-full w-full object-cover brightness-90"
            />
          </div>

          {overlay && (
            <div className="absolute -bottom-6 -left-4 z-20 h-36 w-36 overflow-hidden rounded-4xl border-4 border-white shadow-[0_8px_20px_rgba(19,50,21,0.25)] sm:-left-6 sm:h-44 sm:w-44">
              <img
                src={overlay}
                alt="Additional campus photo"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="flex w-full flex-col gap-3">
          <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.3em] text-parent-mint sm:text-sm">
            {label}
          </span>
          <h2 className="max-w-lg font-[SuperJoyful] text-3xl leading-[1.05] text-parent-mint sm:text-4xl">
            {title}
          </h2>
          <p className="max-w-xl font-[Poppins] text-sm leading-relaxed text-bone/85 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Vision;
