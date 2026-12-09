import React from "react";
import { Loader2 } from "lucide-react";

const RenameSubjectModal = ({
  isOpen,
  subjectName,
  onChange,
  onCancel,
  onSave,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className="font-[Poppins] text-base text-parent-green">
          Rename Subject
        </h2>

        {/* Input */}
        <div className="flex flex-col gap-1 pt-7">
          <label className="font-[Poppins] text-xs text-gray-600">
            Subject Name:
          </label>

          <input
            type="text"
            value={subjectName}
            onChange={onChange}
            className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 font-[Poppins] text-sm text-gray-600 outline-none focus:border-parent-green"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1 rounded-full border border-parent-accent/25 px-4 py-2 font-[Poppins] text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={isSubmitting}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green px-4 py-2 font-[Poppins] text-xs text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenameSubjectModal;
