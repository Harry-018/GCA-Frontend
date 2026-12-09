import React from "react";
import { Loader2 } from "lucide-react";

const RemoveGradeLevelModal = ({
  isOpen,
  gradeLevel,
  errorMessage,
  onCancel,
  onRemove,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-lg">
        <h2 className="font-[Poppins] text-sm text-parent-green">
          Remove Grade Level
        </h2>

        {errorMessage ? (
          <div className="pt-4">
            <p className="text-xs leading-5 text-egg-dark">
              Unable to remove{" "}
              <span className="font-[Poppins] text-12px">{gradeLevel}</span>
              .
            </p>
            <p className="pt-2 text-[12px] lg:text-xs xl:text-sm leading-5 text-reject">
              {errorMessage}
            </p>
          </div>
        ) : (
          <>
            <p className="pt-4 text-xs leading-5 text-egg-dark">
              Are you sure you want to remove
              <span className="font-[Poppins]"> {gradeLevel} </span>
              from the selected school year?
            </p>

            <p className="pt-2 text-[12px] lg:text-xs xl:text-sm text-egg-dark/80">
              The grade level will be archived and can be added again later.
            </p>
          </>
        )}

        <div className="flex gap-2 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-1/2 rounded-full border border-parent-accent/25 py-1.5 text-xs font-[Poppins] text-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {errorMessage ? "Close" : "Cancel"}
          </button>

          {!errorMessage && (
            <button
              type="button"
              onClick={onRemove}
              disabled={isSubmitting}
              className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-full bg-reject py-1.5 text-xs font-[Poppins] text-white hover:bg-reject/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isSubmitting && <Loader2 size={13} className="animate-spin" />}
              {isSubmitting ? "Removing..." : "Remove"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RemoveGradeLevelModal;
