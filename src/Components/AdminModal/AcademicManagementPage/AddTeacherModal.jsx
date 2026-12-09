import React from "react";
import { Loader2 } from "lucide-react";

const AddTeacherModal = ({ email, onChange, onCancel, onSend, loading = false }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-md rounded-2xl border border-parent-accent/25 bg-bone p-5 shadow-lg">
        <h2 className="font-[Poppins] text-sm text-parent-green">
          Add Teacher
        </h2>

        {/* Description */}
        <p className="py-2 text-[11px] lg:text-xs xl:text-sm text-gray-600">
          Enter the email of the teacher to be added
        </p>

        {/* Email */}
        <div className="flex flex-col gap-y-1 py-4">
          <label
            htmlFor="teacher-email"
            className="text-[11px] lg:text-xs xl:text-sm font-[Poppins] text-gray-600"
          >
            Email: <span className="text-red-500">*</span>
          </label>

          <input
            id="teacher-email"
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            className="h-7 w-full rounded-lg border border-gray-400 bg-bone px-3 text-[11px] lg:text-xs xl:text-sm text-gray-600 outline-none focus:border-parent-green"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex h-8 flex-1 items-center justify-center rounded-full border border-gray-400 bg-bone font-[Poppins] text-xs text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onSend(email)}
            disabled={loading}
            className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green font-[Poppins] text-xs text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading && <Loader2 size={13} className="animate-spin" />}
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTeacherModal;
