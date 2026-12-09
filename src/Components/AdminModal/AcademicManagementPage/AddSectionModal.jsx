import React from "react";
import { Loader2 } from "lucide-react";

const AddSectionModal = ({
  isOpen,
  onClose,
  sectionNames = [],
  teachers = [],
  sectionNameId,
  teacherId,
  onSectionNameChange,
  onTeacherChange,
  onCreate,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-5">
      <div className="flex max-h-[calc(100dvh-2.5rem)] w-full max-w-md flex-col gap-y-5 overflow-y-auto rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className="font-[Poppins] text-base text-parent-green">
          Assign Section
        </h2>

        <div className="flex flex-col gap-y-1">
          <label className="text-xs text-gray-600">Section:</label>

          <select
            value={sectionNameId}
            onChange={(event) => onSectionNameChange(event.target.value)}
            className="h-10 w-full rounded-md border border-parent-accent/25 bg-bone px-3 text-xs text-gray-500 "
          >
            <option value="">Select Section</option>

            {sectionNames.map((item) => (
              <option key={item.section_name_id} value={item.section_name_id}>
                {item.section_name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-y-1">
          <label className="text-xs text-gray-600">Assign Teacher:</label>

          <select
            value={teacherId}
            onChange={(event) => onTeacherChange(event.target.value)}
            className="h-10 w-full rounded-md border border-parent-accent/25 bg-bone px-3 text-xs text-gray-500 "
          >
            <option value="">Select Teacher</option>

            {teachers.map((item) => (
              <option key={item.teacher_id} value={item.teacher_id}>
                {item.first_name} {item.last_name}
              </option>
            ))}
          </select>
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
            onClick={onCreate}
            disabled={!sectionNameId || !teacherId || isSubmitting}
            className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full font-[Poppins] text-xs text-white transition ${
              !sectionNameId || !teacherId
                ? "cursor-not-allowed bg-gray-300"
                : "bg-parent-green hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50"
            }`}
          >
            {isSubmitting && <Loader2 size={13} className="animate-spin" />}
            {isSubmitting ? "Assigning..." : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSectionModal;
