import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const getDateValue = (date) => {
  if (!date) return "";

  return new Date(date).toISOString().split("T")[0];
};

const getSchoolYear = (start, end) => {
  if (!start || !end) return "";

  const startYear = new Date(`${start}T00:00:00`).getFullYear();
  const endYear = new Date(`${end}T00:00:00`).getFullYear();

  return `${startYear}-${endYear}`;
};

const EditYearModal = ({ isOpen, onClose, onEdit, schoolYearData }) => {
  const [formData, setFormData] = useState({
    schoolYear: "",
    sy_status: "draft",
    enrollment_status: "open",
    start: "",
    end: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (schoolYearData) {
      const start = getDateValue(schoolYearData.start_date);
      const end = getDateValue(schoolYearData.end_date);

      setFormData({
        schoolYear: getSchoolYear(start, end),
        sy_status: schoolYearData.sy_status || "draft",
        enrollment_status: schoolYearData.enrollment_status || "open",
        start,
        end,
      });
    }
  }, [schoolYearData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "start" || name === "end") {
        updated.schoolYear = getSchoolYear(updated.start, updated.end);
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    try {
      setSaving(true);
      await onEdit?.({
        ...schoolYearData,
        ...formData,
      });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-lg">
        <h2 className=" text-sm font-[Poppins] text-parent-green">
          Edit School Year
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
          {/* School Year and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-2xs text-gray-600">
                School Year:
              </label>

              <input
                type="text"
                name="schoolYear"
                value={formData.schoolYear}
                disabled
                className="w-full rounded-lg border border-parent-accent/25 bg-gray-100 px-2 py-1 font-[Poppins] text-2xs text-gray-500 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-2xs text-gray-600">
                Status:
              </label>

              <select
                name="sy_status"
                value={formData.sy_status}
                onChange={handleChange}
                className="w-full rounded-lg border border-parent-accent/25 bg-bone px-2 py-1 font-[Poppins] text-2xs text-gray-600 "
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          {/* Enrollment */}
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              Enrollment:
            </label>

            <select
              name="enrollment_status"
              value={formData.enrollment_status}
              onChange={handleChange}
              className="w-full rounded-lg border border-parent-accent/25 bg-bone px-2 py-1 font-[Poppins] text-2xs text-gray-600 "
            >
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          {/* School Start and End */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-2xs text-gray-600">
                School Start:
              </label>

              <input
                type="date"
                name="start"
                value={formData.start}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-parent-accent/25 bg-bone px-2 py-1 font-[Poppins] text-2xs text-gray-600 outline-none focus:border-parent-green"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-2xs text-gray-600">
                School End:
              </label>

              <input
                type="date"
                name="end"
                value={formData.end}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-parent-accent/25 bg-bone px-2 py-1 font-[Poppins] text-2xs text-gray-600 outline-none focus:border-parent-green"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="w-1/2 rounded-full border border-parent-accent/25 py-1.5 text-xs font-[Poppins] text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-full bg-parent-green py-1.5 text-xs font-[Poppins] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && <Loader2 size={13} className="animate-spin" />}
              {saving ? "Saving..." : "Edit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditYearModal;
