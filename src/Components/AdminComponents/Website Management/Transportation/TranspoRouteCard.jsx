import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency, formatDistanceKm } from "../../../../lib/formatters.js";

const TranspoRouteCard = ({
  location,
  distance,
  price,
  onEdit,
  onRemove,
}) => {
  return (
    <div className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-parent-accent/25 bg-bone p-4 shadow-[0_8px_20px_rgba(47,107,69,0.12)] sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)]">
      <div className="pr-16 sm:pr-20">
        <p className="font-[PoppinsBold] text-[10px] uppercase tracking-wider text-parent-green/60">
          Route
        </p>

        <h3 className="mt-2 line-clamp-3 font-[PoppinsBold] text-xs leading-relaxed text-parent-green sm:mt-3 sm:text-base">
          {location}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-xl bg-parent-pale px-3 py-2.5 sm:px-4 sm:py-3">
          <p className="font-[PoppinsBold] text-[9px] uppercase tracking-wider text-parent-green/60">
            Distance
          </p>
          <p className="mt-2 truncate font-[PoppinsBold] text-[11px] text-parent-green sm:text-sm">
            {formatDistanceKm(distance)}
          </p>
        </div>

        <div className="rounded-xl bg-parent-pale px-3 py-2.5 sm:px-4 sm:py-3">
          <p className="font-[PoppinsBold] text-[9px] uppercase tracking-wider text-parent-green/60">
            Price
          </p>
          <p className="mt-2 truncate font-[PoppinsBold] text-[11px] text-parent-green sm:text-sm">
            {formatCurrency(price)}
          </p>
        </div>
      </div>

      <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${location}`}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-parent-accent/25 bg-bone text-parent-green transition hover:bg-parent-pale sm:h-8 sm:w-8"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${location}`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-reject/10 text-reject transition hover:bg-reject/20 sm:h-8 sm:w-8"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default TranspoRouteCard;
