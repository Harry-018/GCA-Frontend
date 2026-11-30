import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const GradeLevelCard = ({
  title,
  gradeLevels = [],
  activeGrade,
  onGradeChange,
  fees = [],
  subtotal,
  onEdit,
  onRemove,
}) => {
  return (
    <div className="group relative flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-parent-accent/25 bg-bone p-4 shadow-[0_8px_20px_rgba(47,107,69,0.12)] sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)]">
      {gradeLevels.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {gradeLevels.map((grade) => (
            <button
              key={grade.grade_level_id}
              type="button"
              onClick={() => onGradeChange(grade.grade_level_id)}
              className={`rounded-full px-4 py-2 font-[Poppins] text-xs transition ${
                activeGrade === grade.grade_level_id
                  ? "bg-parent-green text-white"
                  : "text-gray-500 hover:bg-parent-accent/15"
              }`}
            >
              {grade.grade_level_name}
            </button>
          ))}
        </div>
      )}

      <div className="pr-16 sm:pr-20">
        <p className="font-[PoppinsBold] text-[10px] uppercase tracking-wider text-parent-green/60">
          Grade Level
        </p>

        <h3 className="mt-2 font-[PoppinsBold] text-xs uppercase text-parent-green sm:mt-3 sm:text-base">
          {title}
        </h3>
      </div>

      <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${title}`}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-parent-accent/25 bg-bone text-parent-green transition hover:bg-parent-pale sm:h-8 sm:w-8"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${title}`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-reject/10 text-reject transition hover:bg-reject/20 sm:h-8 sm:w-8"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col">
        {fees.map((fee, index) => (
          <div
            key={fee.key || fee.name}
              className={`flex items-center justify-between gap-4 py-2.5 sm:py-3 ${index !== fees.length - 1 ? "border-b border-parent-accent/15" : ""}`}
            >
              <div className="min-w-0">
                <p className="font-[Poppins] text-xs text-parent-green/80 sm:text-sm">{fee.name}</p>
                {fee.description && <p className="text-[10px] text-parent-green/50 sm:text-xs">{fee.description}</p>}
              </div>
              <span className="shrink-0 font-[PoppinsBold] text-xs text-parent-green sm:text-sm">{fee.amount}</span>
            </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-parent-accent/20 pt-4">
        <span className="text-xs font-[Poppins] text-parent-green/70 sm:text-sm">Subtotal:</span>
        <span className="text-sm font-[PoppinsBold] text-parent-green sm:text-base">{subtotal}</span>
      </div>
    </div>
  );
};

export default GradeLevelCard;
