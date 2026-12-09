import React from "react";
import { Loader2 } from "lucide-react";

const ApprovedModal = ({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  danger = false,
  loading = false,
}) => {

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4 font-[Poppins]">
      <div className="w-full max-w-md rounded-2xl bg-bone px-5 py-5 shadow-lg">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-[Poppins] text-parent-green text-center">
            {title}
          </h2>
          <p className="text-xs text-gray-600 text-center">
            {message}
          </p>
        </div>

        <div className="flex justify-center gap-5 py-6">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-full border border-gray-400 px-5 py-1.5 text-md font-[Poppins] text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            CANCEL
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-1.5 text-md font-[Poppins] text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
              danger
                ? "bg-reject hover:bg-reject/80"
                : "bg-parent-green hover:bg-parent-accent"
            }`}
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApprovedModal;
