const Mission = ({
  label = "Our Mission",
  title = "Raising Godly and Lifelong Learners",
  description = "",
  onEdit,
}) => {
  return (
    <section className="flex h-full min-w-0 flex-col rounded-3xl border border-parent-accent/15 bg-bone p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-[PoppinsBold] uppercase tracking-[0.14em] text-parent-accent">
            Mission &amp; Vision
          </p>
          <h2 className="mt-1 text-sm font-[PoppinsBold] text-parent-green sm:text-base">
            {label}
          </h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="rounded-xl bg-parent-green px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parent-green"
        >
          Edit
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3">
        <div>
          <p className="text-xs font-[PoppinsBold] uppercase tracking-wide text-gray-500">
            Title
          </p>
          <div className="mt-1.5 rounded-2xl border border-parent-accent/10 bg-white px-3 py-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
            {title}
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <p className="text-xs font-[PoppinsBold] uppercase tracking-wide text-gray-500">
            Description
          </p>
          <div className="mt-1.5 flex-1 rounded-2xl border border-parent-accent/10 bg-white px-3 py-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
            {description}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
