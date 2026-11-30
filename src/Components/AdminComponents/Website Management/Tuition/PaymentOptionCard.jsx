import { Pencil, Trash2 } from "lucide-react";

const formatCurrency = (amount) =>
  Number(amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const PaymentOptionCard = ({ options = [], onEdit, onRemove }) => {
  return (
    <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {options.map((option) => (
        <div
          key={option.id}
          className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-parent-accent/25 bg-bone p-4 shadow-[0_8px_20px_rgba(47,107,69,0.12)] sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)]"
        >
          <div className="pr-16 sm:pr-20">
            <p className="font-[PoppinsBold] text-[10px] uppercase tracking-wider text-parent-green/60">
              Option
            </p>

            <h4 className="mt-2 line-clamp-3 font-[PoppinsBold] text-xs leading-relaxed text-parent-green sm:mt-3 sm:text-base">
              {option.name}
            </h4>

            <p className="mt-1 wrap-break-word text-[10px] leading-relaxed text-parent-green/60 sm:text-xs">
              Due: {option.dueDate || "N/A"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl bg-parent-pale px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-[PoppinsBold] text-[9px] uppercase tracking-wider text-parent-green/60">
                Discount
              </p>
              <p className="mt-2 truncate font-[PoppinsBold] text-[11px] text-parent-green sm:text-sm">
                ₱{formatCurrency(option.discount)}
              </p>
            </div>

            <div className="rounded-xl bg-parent-pale px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-[PoppinsBold] text-[9px] uppercase tracking-wider text-parent-green/60">
                Monthly
              </p>
              <p className="mt-2 truncate font-[PoppinsBold] text-[11px] text-parent-green sm:text-sm">
                ₱{formatCurrency(option.installment)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-1 border-t border-parent-accent/15 pt-3">
            <span className="font-[PoppinsBold] text-[9px] uppercase tracking-wider text-parent-green/60">
              Total
            </span>
            <span className="font-[PoppinsBold] text-[10px] text-parent-green sm:text-xs">
              ₱{formatCurrency(option.totalBoys)} - ₱
              {formatCurrency(option.totalGirls)}
            </span>
          </div>

          <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
            <button
              type="button"
              onClick={() => onEdit(option)}
              aria-label={`Edit ${option.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-parent-accent/25 bg-bone text-parent-green transition hover:bg-parent-pale sm:h-8 sm:w-8"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>

            {onRemove && (
              <button
                type="button"
                onClick={() => onRemove(option)}
                aria-label={`Remove ${option.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-reject/10 text-reject transition hover:bg-reject/20 sm:h-8 sm:w-8"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PaymentOptionCard;
