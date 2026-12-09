import React, { useState } from "react";
import { Loader2 } from "lucide-react";

const EditTeacherModal = ({ teacher, onClose, onSave, saving = false }) => {
  const [formData, setFormData] = useState({
    teacher_status: teacher?.teacher_status ?? "active",
  });

  const statusOptions = ["active", "on_leave", "resigned"];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(formData);
  };

  if (!teacher) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="max-h-[calc(100dvh-2.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-parent-accent/25 bg-bone p-5 shadow-lg">
        <h2 className="font-[Poppins] text-sm text-parent-green">
          Teacher Information
        </h2>

        {/* Information */}
        <div className="grid grid-cols-1 gap-x-8 py-5 text-[11px] lg:text-xs xl:text-sm text-gray-500 md:grid-cols-3">
          {/* Teacher Information */}
          <div className="flex flex-col gap-y-2">
            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Teacher ID:</span>
              <span>{teacher.teacher_num || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Last Name:</span>
              <span>{teacher.last_name || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">First Name:</span>
              <span>{teacher.first_name || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Middle Name:</span>
              <span>{teacher.middle_name || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Gender:</span>
              <span>{teacher.gender || "—"}</span>
            </div>
          </div>

          {/* Additional Information */}
          <div className="flex flex-col gap-y-2">
            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Status:</span>

              <select
                name="teacher_status"
                value={formData.teacher_status}
                onChange={handleChange}
                disabled={saving}
                className="h-7 w-36 border border-parent-accent/25 bg-white/80 rounded-2xl  px-2 text-2xs leading-none text-egg-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status === "on_leave"
                      ? "On Leave"
                      : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Date of Birth:</span>
              <span>
                {teacher.bdate
                  ? (() => {
                      const [year, month, day] = teacher.bdate
                        .split("T")[0]
                        .split("-");

                      return `${month}-${day}-${year}`;
                    })()
                  : "—"}
              </span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Place of Birth:</span>
              <span>{teacher.birthplace || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Religion:</span>
              <span>{teacher.religion || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Civil Status:</span>
              <span>{teacher.civil_status || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Contact No.:</span>
              <span>{teacher.contact_num || "—"}</span>
            </div>
          </div>

          {/* Address Information */}
          <div className="flex flex-col gap-y-2">
            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Email:</span>
              <span className="w-20 wrap-break-word">
                {teacher.email || "—"}
              </span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">House No. / Street:</span>
              <span>{teacher.address?.street || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Barangay:</span>
              <span>{teacher.address?.barangay || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">City / Municipality:</span>
              <span>{teacher.address?.city || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Zip Code:</span>
              <span>{teacher.address?.zipCode || "—"}</span>
            </div>

            <div className="flex min-h-5 items-center">
              <span className="w-36 shrink-0">Province:</span>
              <span>{teacher.address?.province || "—"}</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="flex h-8 flex-1 items-center justify-center rounded-full border border-gray-400 bg-bone font-[Poppins] text-xs text-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green font-[Poppins] text-xs text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving && <Loader2 size={13} className="animate-spin" />}
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTeacherModal;
