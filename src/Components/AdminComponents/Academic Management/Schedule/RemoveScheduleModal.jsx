import React from "react";
import { Loader2 } from "lucide-react";

const RemoveScheduleModal = ({
  isOpen,
  onClose,
  scheduleName,
  onRemove,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-5">
      <div className="flex w-full max-w-md flex-col gap-y-5 rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className="font-[Poppins] text-base text-reject">
          Remove Schedule
        </h2>

        {/* Message */}
        <div className="flex flex-col gap-y-3 text-xs leading-relaxed text-gray-600">
          <p>
            Clicking “Remove” will delete the schedule
            {scheduleName ? ` (${scheduleName})` : ""} from this section.
          </p>

          <p>
            It will not permanently delete the data. It will just remove
            the schedule from the section list.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="h-9 flex-1 rounded-full border border-parent-accent/25 bg-transparent font-[Poppins] text-xs text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onRemove(scheduleName)}
            disabled={isSubmitting}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-reject font-[Poppins] text-xs text-white transition hover:bg-reject/80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveScheduleModal;