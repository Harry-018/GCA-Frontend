import React from "react";
import { LoaderCircle } from "lucide-react";

const EditVideoModal = ({
  isOpen,
  videoTitle = "",
  video = null,
  onChange,
  onClose,
  onSave,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-parent-accent/20 bg-bone p-5 shadow-lg">
        <h2 className=" text-[9px] font-[Poppins] text-parent-green sm:text-sm">
          Edit Video
        </h2>

        {/* Video Title */}
        <div className="flex flex-col gap-1.5 pt-5">
          <label className="font-[Poppins] text-[9px] text-[#555555] sm:text-2xs">
            Video Title:
          </label>

          <input
            type="text"
            value={videoTitle}
            onChange={(e) => onChange?.("videoTitle", e.target.value)}
            placeholder="Grace Christian Learning Hymn"
            className="w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 font-[Poppins] text-[9px] text-[#555555] outline-none placeholder:text-[#999999] focus:border-parent-accent sm:text-2xs"
          />
        </div>

        {/* Video File */}
        <div className="flex flex-col gap-1.5 pt-4">
          <label className="font-[Poppins] text-[9px] text-[#555555] sm:text-2xs">
            Video File:
          </label>

          <input
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => onChange?.("video", e.target.files?.[0] || null)}
            className="w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 font-[Poppins] text-[9px] text-[#555555] outline-none file:mr-3 file:rounded-md file:border-0 file:bg-parent-green file:px-3 file:py-1 file:font-[Poppins] file:text-[9px] file:text-white hover:file:bg-parent-green sm:text-2xs"
          />

          <p className="font-[Poppins] text-[8px] text-gray-500 sm:text-xs">
            Leave empty to keep the current video.
          </p>

          {video && (
            <p className="truncate font-[Poppins] text-[8px] text-gray-600 sm:text-xs">
              Selected: {video.name}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-parent-accent/30 px-5 py-2 text-[9px] font-[Poppins] text-[#555555] transition hover:bg-bone sm:text-xs"
          >
            Close
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-full bg-parent-green px-5 py-2 text-[9px] font-[Poppins] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
          >
            {loading ? (
              <>
                <LoaderCircle size={14} className="animate-spin" />
                Saving...
              </>
            ) : (
              "Save"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditVideoModal;
