import React from "react";
import { Loader2 } from "lucide-react";

const RemoveSkillModal = ({
  isOpen,
  onCancel,
  onRemove,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className=" text-sm font-[Poppins] text-reject">
          Remove Skill
        </h2>

        {/* Message */}
        <p className="pt-4 font-[Poppins] text-xs leading-relaxed text-gray-600">
          Clicking "Remove" will remove this skill and its information,
          such as the skill name and description.
        </p>

        {/* Buttons */}
        <div className="flex gap-2 pt-4">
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
            onClick={onRemove}
            disabled={isSubmitting}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-reject px-4 py-2 text-xs font-[Poppins] text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveSkillModal;