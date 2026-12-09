import React from "react";
import { Loader2 } from "lucide-react";

const AddSubjectModal = ({
  isOpen,
  subjects = [],
  selectedSubjectIds = [],
  onToggle,
  onCancel,
  onAdd,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-lg">
        <h2 className=" text-sm font-[Poppins] text-parent-green">
          Add Subjects
        </h2>

        <div className="flex flex-col gap-1 pt-4">
          <label className="font-[Poppins] text-2xs text-gray-600">
            Select Subjects:
          </label>

          <div className="max-h-64 overflow-y-auto rounded-lg border border-parent-accent/25 bg-bone">
            {subjects.length === 0 ? (
              <p className="px-3 py-4 text-center font-[Poppins] text-2xs text-gray-400">
                No available subjects.
              </p>
            ) : (
              subjects.map((subject) => {
                const subjectId = Number(subject.subject_id);
                const isSelected = selectedSubjectIds.includes(subjectId);

                return (
                  <label
                    key={subject.subject_id}
                    className="flex cursor-pointer items-center gap-2 border-b border-gray-100 px-3 py-2.5 last:border-b-0 hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggle(subjectId)}
                      className="h-3.5 w-3.5 accent-parent-green"
                    />

                    <span className="font-[Poppins] text-2xs text-gray-600">
                      {subject.subject_name}
                    </span>
                  </label>
                );
              })
            )}
          </div>

          <p className="pt-1 font-[Poppins] text-2xs text-gray-400">
            {selectedSubjectIds.length} subject
            {selectedSubjectIds.length !== 1 ? "s" : ""} selected
          </p>
        </div>

        <div className="flex gap-2 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="w-1/2 rounded-full border border-parent-accent/25 py-1.5 text-xs font-[Poppins] text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onAdd}
            disabled={selectedSubjectIds.length === 0 || isSubmitting}
            className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-full bg-parent-green py-1.5 text-xs font-[Poppins] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Adding..." : "Add Selected"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSubjectModal;
