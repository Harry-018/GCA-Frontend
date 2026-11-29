import React from "react";

const RemoveFaqModal = ({
  isOpen,
  onClose,
  faq,
  onConfirm,
  loading = false,
}) => {
  if (!isOpen || !faq) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-md rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-md sm:p-6">
        <div className="mb-5">
          <h2 className="text-sm font-[Poppins] text-reject sm:text-base">
            Remove FAQ
          </h2>

          <p className="mt-1 text-[9px] text-gray-500 sm:text-xs">
            This action will permanently remove the FAQ.
          </p>
        </div>

        <div className="rounded-lg border border-parent-accent/25 bg-bone p-3">
          <p className="text-[9px] text-gray-500 sm:text-xs">Question:</p>

          <p className="mt-1 text-[10px] text-gray-700 sm:text-sm">
            {faq.question}
          </p>
        </div>

        <p className="mt-4 text-[9px] leading-relaxed text-gray-500 sm:text-xs">
          Are you sure you want to remove this FAQ? This action cannot be
          undone.
        </p>

        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 rounded-full border border-parent-accent/25 px-4 py-2 text-[9px] text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm(faq.faq_id)}
            disabled={loading}
            className="flex-1 rounded-full bg-reject px-4 py-2 text-[9px] text-white transition hover:bg-reject/80 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
          >
            {loading ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveFaqModal;
