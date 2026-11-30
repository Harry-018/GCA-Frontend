const WhyParentsChooseUs = ({ reasons = [], onAdd, onEdit, onRemove }) => {
  return (
    <section className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-parent-accent/30 bg-egg shadow-[0_8px_20px_rgba(47,107,69,0.12)]">
      <button
        type="button"
        onClick={onAdd}
        className="absolute right-4 top-4 z-30 rounded-xl bg-parent-green px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent"
      >
        Add reason
      </button>

      <div className="px-4 pb-6 pt-12 sm:px-5 sm:pb-7 sm:pt-14 lg:px-6">
        <div>
          <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.25em] text-parent-green/75 sm:text-sm sm:tracking-[0.35em]">Parent Highlights</span>
          <h2 className="mt-2 max-w-2xl font-[SuperJoyful] text-3xl leading-[1.05] text-parent-green sm:mt-3 sm:text-4xl">
            Why Parents Choose Us
          </h2>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
            {reasons.length === 0 ? (
              <div className="rounded-xl bg-parent-pale/50 px-4 py-6 text-center text-sm text-parent-green/75 shadow-sm ring-1 ring-parent-green/10">
                No parent highlights yet. Add a reason to show families what makes your school special.
              </div>
            ) : (
              reasons.map((reason, index) => (
                <div key={reason.id} className="flex flex-wrap items-start gap-3 rounded-xl bg-parent-pale/50 p-3 shadow-sm ring-1 ring-parent-green/10 sm:flex-nowrap sm:items-center sm:gap-3.5 sm:p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-parent-green/10 text-xs font-[PoppinsBold] text-parent-green">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="min-w-0 flex-1 basis-[calc(100%-3rem)] text-xs leading-relaxed text-egg-dark/80 sm:basis-auto sm:text-sm">
                    {reason.text}
                  </p>
                  <div className="flex w-full shrink-0 justify-end gap-2 sm:w-auto">
                    <button type="button" onClick={() => onEdit?.(reason)} className="rounded-lg bg-parent-green/10 px-3 py-1.5 text-xs font-[PoppinsBold] text-parent-green ring-1 ring-parent-green/15 transition hover:bg-parent-green/20">Edit</button>
                    <button type="button" onClick={() => onRemove?.(reason)} className="rounded-lg bg-reject/10 px-3 py-1.5 text-xs font-[PoppinsBold] text-reject ring-1 ring-reject/20 transition hover:bg-reject/15">Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyParentsChooseUs;
