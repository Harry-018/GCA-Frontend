import React, { useState } from "react";
import { Loader2, X } from "lucide-react";

const GRADE_ORDER_BY_NAME = {
  nursery: 1,
  "pre kinder": 2,
  kinder: 3,
  "grade 1": 4,
};

const GRADE_NAME_BY_ORDER = {
  1: "Nursery",
  2: "Pre-Kinder",
  3: "Kinder",
  4: "Grade 1",
};

const normalizeGradeName = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");

const getGradeOrder = ({ grade_level_order, grade_level_name }) => {
  const explicitOrder = Number(grade_level_order);

  if (Number.isInteger(explicitOrder) && explicitOrder > 0) {
    return explicitOrder;
  }

  const name = normalizeGradeName(grade_level_name);

  if (GRADE_ORDER_BY_NAME[name]) {
    return GRADE_ORDER_BY_NAME[name];
  }

  const numberedGrade = name.match(/^grade\s*(\d+)$/);

  return numberedGrade ? Number(numberedGrade[1]) + 3 : null;
};

const getGradeName = (order) => {
  if (!order) return "the next grade level";

  return GRADE_NAME_BY_ORDER[order] ?? `Grade ${order - 3}`;
};

const PromoteStudentModal = ({
  isOpen,
  onClose,
  selectedStudentIds,
  gradeLevels = [],
  currentSyGradeLevelId,
  currentGradeLevelName,
  currentGradeLevelOrder,
  onPromote,
}) => {
  const [targetSchoolYearId, setTargetSchoolYearId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const currentOrder = getGradeOrder({
    grade_level_order: currentGradeLevelOrder,
    grade_level_name: currentGradeLevelName,
  });
  const nextOrder = currentOrder ? currentOrder + 1 : null;
  const nextGradeName = getGradeName(nextOrder);

  /*
   * The promotion model only allows movement to the immediate next grade.
   * School years can be active or draft as long as that grade placement exists.
   */
  const eligiblePlacements = nextOrder
    ? gradeLevels.filter(
        (item) =>
          Number(item.sy_grade_level_id) !== Number(currentSyGradeLevelId) &&
          getGradeOrder(item) === nextOrder,
      )
    : [];

  const schoolYears = [];

  eligiblePlacements.forEach((item) => {
    const exists = schoolYears.some(
      (year) => Number(year.school_year_id) === Number(item.school_year_id),
    );

    if (!exists) {
      schoolYears.push({
        school_year_id: item.school_year_id,
        start_date: item.start_date,
        end_date: item.end_date,
      });
    }
  });

  const selectedAcademicPlacement = eligiblePlacements.find(
    (item) => Number(item.school_year_id) === Number(targetSchoolYearId),
  );

  const formatSchoolYear = (startDate, endDate) => {
    if (!startDate || !endDate) {
      return "Unknown School Year";
    }

    return `${new Date(startDate).getFullYear()} - ${new Date(
      endDate,
    ).getFullYear()}`;
  };

  const handlePromote = async () => {
    if (!selectedAcademicPlacement || submitting) return;

    try {
      setSubmitting(true);

      await onPromote(Number(selectedAcademicPlacement.sy_grade_level_id));
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-md rounded-2xl bg-bone shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-parent-accent/15 px-6 py-4">
          <div>
            <h2 className="font-[Poppins] text-base text-parent-green">
              Promote Students
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Select the target school year. Students move to the next grade
              level only.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <div className="rounded-xl bg-bone p-4">
            <p className="text-xs text-gray-500">Selected students</p>

            <p className="mt-1 font-[Poppins] text-sm text-gray-700">
              {selectedStudentIds.length}
            </p>
          </div>

          {/* Grade Movement */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-parent-pale/40 p-4">
            <div>
              <p className="text-xs text-gray-500">Current grade</p>

              <p className="mt-1 font-[Poppins] text-sm text-gray-700">
                {currentGradeLevelName || "Current grade level"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Promote to</p>

              <p className="mt-1 font-[Poppins] text-sm text-parent-green">
                {nextGradeName}
              </p>
            </div>
          </div>

          {/* School Year */}
          <div>
            <label className="mb-2 block text-xs text-gray-600">
              Target School Year
            </label>

            <select
              value={targetSchoolYearId}
              onChange={(event) => setTargetSchoolYearId(event.target.value)}
              className="h-10 w-full rounded-lg border border-parent-accent/25 bg-bone px-3 text-xs text-gray-700 "
            >
              <option value="">Select school year</option>

              {schoolYears.map((item) => (
                <option key={item.school_year_id} value={item.school_year_id}>
                  {formatSchoolYear(item.start_date, item.end_date)}
                </option>
              ))}
            </select>

            {eligiblePlacements.length === 0 && (
              <p className="mt-2 text-[11px] text-reject">
                No placement for {nextGradeName} is available in an active or
                draft school year.
              </p>
            )}
          </div>

          <p className="text-[11px] leading-5 text-gray-500 lg:text-xs xl:text-sm">
            Students will be promoted to {nextGradeName} for the selected
            school year. They will not be assigned to a section automatically.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-parent-accent/15 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-parent-accent/25 px-5 py-2 text-xs text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!selectedAcademicPlacement || submitting}
            onClick={handlePromote}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-parent-green px-5 py-2 text-xs text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting && <Loader2 size={13} className="animate-spin" />}
            {submitting ? "Promoting..." : "Promote Students"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromoteStudentModal;
