const WhyParentsChooseUs = ({ reasons = [], onAdd, onEdit, onRemove }) => {
  return (
    <section className="flex h-full min-w-0 flex-col rounded-3xl border border-parent-accent/15 bg-bone p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-[PoppinsBold] uppercase tracking-[0.14em] text-parent-accent">
            Parent highlights
          </p>
          <h2 className="mt-1 text-sm font-[PoppinsBold] text-parent-green sm:text-base">
            Why parents choose us
          </h2>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="shrink-0 rounded-xl bg-parent-green px-3 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parent-green sm:px-4"
        >
          Add reason
        </button>
      </div>

      <div className="thin-scrollbar mt-4 flex max-h-[32.375rem] flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
        {reasons.length === 0 ? (
          <div className="rounded-2xl border border-parent-accent/10 bg-white px-3 py-6 text-center text-xs text-gray-400">
            No parent highlights yet. Add a reason to show families what makes
            your school special.
          </div>
        ) : (
          reasons.map((reason, index) => (
            <div
              key={reason.id}
              className="flex shrink-0 flex-col gap-2 rounded-2xl border border-parent-accent/10 bg-white px-3 py-3"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-parent-pale/50 text-[10px] font-[PoppinsBold] text-parent-green">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="min-w-0 flex-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                  {reason.text}
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => onEdit?.(reason)}
                  className="rounded-xl border border-parent-accent/20 px-3 py-1.5 text-xs font-[Poppins] text-parent-green transition hover:bg-parent-pale/30"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onRemove?.(reason)}
                  className="rounded-xl border border-reject/20 bg-reject/5 px-3 py-1.5 text-xs font-[Poppins] text-reject transition hover:bg-reject/10"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default WhyParentsChooseUs;
