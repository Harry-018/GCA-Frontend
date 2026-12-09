import React, { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";

import {
  ANNOUNCEMENT_TIME_OPTIONS,
  ANNOUNCEMENT_TIME_RANGE_LABEL,
  formatAnnouncementTime,
  isAllowedAnnouncementTime,
  normalizeAnnouncementTime,
} from "./announcementTimes.js";

const emptyForm = {
  title: "",
  eventDate: "",
  startTime: "",
  endTime: "",
  venue: "",
  description: "",
};

const EditAnnouncementModal = ({ isOpen, onClose, onSave, announcement }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [timeError, setTimeError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (announcement) {
      setFormData({
        title: announcement.title || "",
        eventDate: announcement.eventDate || "",
        startTime: normalizeAnnouncementTime(announcement.startTime),
        endTime: normalizeAnnouncementTime(announcement.endTime),
        venue: announcement.venue || "",
        description: announcement.description || "",
      });
      setTimeError("");
    }
  }, [announcement]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTimeError("");

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "title" || name === "venue" ? value.toUpperCase() : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (
      !isAllowedAnnouncementTime(formData.startTime) ||
      !isAllowedAnnouncementTime(formData.endTime)
    ) {
      setTimeError(`Time must be between ${ANNOUNCEMENT_TIME_RANGE_LABEL}.`);
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setTimeError("End time must be after start time.");
      return;
    }

    try {
      setSaving(true);
      await onSave?.({
        ...announcement,
        ...formData,
        startTime: normalizeAnnouncementTime(formData.startTime),
        endTime: normalizeAnnouncementTime(formData.endTime),
      });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const inputStyle =
    "w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-xs text-gray-600 outline-none focus:border-parent-green focus:ring-1 focus:ring-parent-accent";

  const selectStyle =
    "w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-xs text-gray-600";

  const labelStyle = "text-2xs text-gray-600";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col gap-5 overflow-y-auto rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-[Poppins] text-parent-green">
            Edit Announcement
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 transition-colors hover:text-gray-600"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Title + Event Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[2fr_1.2fr]">
            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="title" className={labelStyle}>
                Title:
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* Event Date */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="eventDate" className={labelStyle}>
                Event Date:
              </label>

              <input
                id="eventDate"
                name="eventDate"
                type="date"
                value={formData.eventDate}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>
          </div>

          {/* Start Time + End Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Start Time */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="startTime" className={labelStyle}>
                Start Time:
              </label>

              <select
                id="startTime"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className={selectStyle}
                required
              >
                <option value="">Select Time</option>

                {ANNOUNCEMENT_TIME_OPTIONS.map((time) => (
                  <option key={time} value={time}>
                    {formatAnnouncementTime(time)}
                  </option>
                ))}
              </select>
            </div>

            {/* End Time */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="endTime" className={labelStyle}>
                End Time:
              </label>

              <select
                id="endTime"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className={selectStyle}
                required
              >
                <option value="">Select Time</option>

                {ANNOUNCEMENT_TIME_OPTIONS.map((time) => (
                  <option key={time} value={time}>
                    {formatAnnouncementTime(time)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {timeError && (
            <p role="alert" className="-mt-3 text-[11px] text-red-600">
              {timeError}
            </p>
          )}

          {/* Venue */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="venue" className={labelStyle}>
              Venue:
            </label>

            <input
              id="venue"
              name="venue"
              type="text"
              value={formData.venue}
              onChange={handleChange}
              className={inputStyle}
              required
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className={labelStyle}>
              Description:
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={8}
              className={`${inputStyle} resize-none`}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="w-1/2 rounded-full border border-parent-accent/25 px-4 py-2 text-xs font-[Poppins] text-gray-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-full bg-parent-green px-4 py-2 text-xs font-[Poppins] text-white transition-colors hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving && <Loader2 size={13} className="animate-spin" />}
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAnnouncementModal;
