import React from "react";
import { Loader2 } from "lucide-react";

const SkillModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingSkill,
  skillName,
  setSkillName,
  description,
  setDescription,
  saving = false,
}) => {
  if (!isOpen) return null;

  const isEditing = Boolean(editingSkill);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 ">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-lg rounded-2xl bg-bone p-6 shadow-lg"
      >
        <h2 className="font-[Poppins] text-base text-parent-green">
          {isEditing ? "Edit Skill" : "Add Skill"}
        </h2>

        <div className="mt-5 space-y-4">
          {/* Skill Name */}
          <div>
            <label className="text-xs text-gray-500">Skill Name</label>

            <input
              type="text"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              autoFocus
              className="mt-2 h-10 w-full rounded-xl border border-parent-accent/25 bg-bone px-3 text-xs text-gray-700 outline-none focus:border-parent-green"
              placeholder="Enter skill name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-500">Description</label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="mt-2 w-full resize-none rounded-xl border border-parent-accent/25 bg-bone p-3 text-xs text-gray-700 outline-none focus:border-parent-green"
              placeholder="Describe the skill"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="h-9 flex-1 rounded-full border border-parent-accent/25 text-xs text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green text-xs text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <Loader2 size={13} className="animate-spin" />}
            {saving ? "Saving..." : isEditing ? "Save" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SkillModal;
