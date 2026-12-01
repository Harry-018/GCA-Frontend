import { BookOpenCheck, Pencil, Trash2 } from "lucide-react";
import FaqAnswer from "../../../FaqAnswer.jsx";

const FaqCard = ({
  index = 0,
  question,
  answer,
  displayOrder = 0,
  status = "inactive",
  onEdit,
  onRemove,
}) => {
  const isActive = status === "active";

  return (
    <div className="group relative flex w-full flex-col items-start justify-center gap-3 overflow-hidden rounded-2xl border border-parent-accent/25 bg-bone px-5 py-5 text-left shadow-[0_8px_20px_rgba(47,107,69,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:bg-parent-pale/60 hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)] sm:flex-row sm:items-center sm:px-7">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-parent-green text-bone transition-colors group-hover:bg-parent-accent">
        <BookOpenCheck
          aria-hidden="true"
          className="h-4.5 w-4.5"
          strokeWidth={2.2}
        />
      </span>

      <div className="min-w-0 flex-1 pr-16 sm:pr-0">
        <h3 className="font-[PoppinsBold] text-xs leading-tight text-parent-green sm:text-sm">
          {question}
        </h3>

        <p className="mt-1 line-clamp-3 font-[Poppins] text-[10px] leading-relaxed text-parent-green/80 transition-colors group-hover:text-parent-green sm:text-xs">
          <FaqAnswer answer={answer} interactive={false} />
        </p>

        <div className="mt-2 flex items-center gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-[8px] font-[PoppinsBold] uppercase tracking-wider sm:text-[9px] ${
              isActive
                ? "bg-parent-pale text-parent-green"
                : "bg-parent-green/10 text-parent-green/60"
            }`}
          >
            {isActive ? "Active" : "Inactive"}
          </span>

          <span className="text-[8px] text-parent-green/50 sm:text-[9px]">
            Order {displayOrder || index + 1}
          </span>
        </div>
      </div>

      <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:static sm:ml-auto">
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${question}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-parent-accent/25 bg-bone text-parent-green transition hover:bg-parent-pale"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        )}

        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${question}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-reject/10 text-reject transition hover:bg-reject/20"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FaqCard;
