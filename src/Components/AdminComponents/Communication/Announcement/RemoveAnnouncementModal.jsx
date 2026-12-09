import React, { useState } from "react";
import { Loader2 } from "lucide-react";

const RemoveAnnouncementModal = ({
  isOpen,
  onClose,
  onRemove,
  announcement,
}) => {
  const [removing, setRemoving] = useState(false);

  if (!isOpen) return null;

  const handleRemove = async () => {
    if (removing) return;

    try {
      setRemoving(true);
      await onRemove?.(announcement);
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-5">
      <div className="flex max-h-[calc(100dvh-2.5rem)] w-full max-w-md flex-col gap-y-5 overflow-y-auto rounded-2xl bg-bone p-6 shadow-lg">
        <h2 className="font-[Poppins] text-base text-reject">
          Remove Announcement
        </h2>

        {/* Message */}
        <div className="flex flex-col gap-y-3 text-xs leading-relaxed text-gray-600">
          <p>
            Clicking “Remove” will remove this announcement and its information.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3">
          <button
            type="button"
            onClick={onClose}
            disabled={removing}
            className="h-9 flex-1 rounded-full border border-parent-accent/25 bg-transparent font-[Poppins] text-xs text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleRemove}
            disabled={removing}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-reject font-[Poppins] text-xs text-white transition hover:bg-reject/80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {removing && <Loader2 size={13} className="animate-spin" />}
            {removing ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveAnnouncementModal;