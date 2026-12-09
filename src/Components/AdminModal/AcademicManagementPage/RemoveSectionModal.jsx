import React from "react";
import { Loader2 } from "lucide-react";

const RemoveSectionModal = ({
  isOpen,
  onClose,
  sectionName,
  onRemove,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-5">
      <div className="flex max-h-[calc(100dvh-2.5rem)] w-full max-w-md flex-col gap-y-5 overflow-y-auto rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className="font-[Poppins] text-base text-reject">
          Deactivate Section
        </h2>

        <div className="flex flex-col gap-y-3 text-xs leading-relaxed text-gray-600">
          <p>
            Are you sure you want to deactivate{" "}
            <span className="font-[Poppins]">{sectionName}</span>?
          </p>

          <p>
            The section will no longer appear in the active section list. Its
            information will be cleared such as assigned teacher and added
            students.
          </p>

          <span className="font-[Poppins]">
            This will not permanently delete data.
          </span>
        </div>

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
            onClick={onRemove}
            disabled={isSubmitting}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-reject font-[Poppins] text-xs text-white transition hover:bg-reject/80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Deactivating..." : "Deactivate"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveSectionModal;
