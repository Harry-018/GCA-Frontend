import React from "react";
import { Loader2 } from "lucide-react";

const EditScheduleModal = ({
  gradeLevel,
  schoolYear,
  section,
  subjects = [],
  teachers = [],
  days = [],
  rooms = [],
  times = [],
  formData,
  onChange,
  onCancel,
  onSave,
  isSubmitting = false,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center font-[Poppins] justify-center bg-black/20 p-5">
      <div className="w-full max-w-md rounded-2xl bg-bone px-5 py-4.25 shadow-lg sm:px-5.5 sm:py-4.25">
        <h2 className="font-[Poppins] text-[12px] lg:text-xs xl:text-sm text-parent-green">
          Edit Schedule
        </h2>

        {/* Fixed Information */}
        <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-2xs text-gray-600">Grade Level:</p>

            <p className="text-2xs text-gray-600">{gradeLevel}</p>
          </div>

          <div>
            <p className=" text-2xs text-gray-600">School Year:</p>

            <p className="font-[Poppins] text-2xs text-gray-600">
              {schoolYear}
            </p>
          </div>

          <div>
            <p className="text-2xs text-gray-600">Section:</p>

            <p className="font-[Poppins] text-2xs text-gray-600">{section}</p>
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1 pt-5">
          <label className="font-[Poppins] text-2xs text-gray-600">
            Subject:
          </label>

          <select
            name="subject"
            value={formData.subject}
            onChange={onChange}
            className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
          >
            <option value="">Select Subject</option>

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>

        {/* Teacher */}
        <div className="flex flex-col gap-1 pt-3">
          <label className="font-[Poppins] text-2xs text-gray-600">
            Teacher:
          </label>

          <select
            name="teacher"
            value={formData.teacher}
            onChange={onChange}
            className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
          >
            <option value="">Select Teacher</option>

            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name}
              </option>
            ))}
          </select>
        </div>

        {/* Day / Room */}
        <div className="grid grid-cols-1 gap-2 pt-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              Day:
            </label>

            <select
              name="day"
              value={formData.day}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
            >
              <option value="">Select Day</option>

              {days.map((day) => (
                <option key={day.id} value={day.id}>
                  {day.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              Room:
            </label>

            <select
              name="room"
              value={formData.room}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
            >
              <option value="">Select Room</option>

              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* From / To */}
        <div className="grid grid-cols-1 gap-2 pt-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              From:
            </label>

            <select
              name="from"
              value={formData.from}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
            >
              <option value="">Select Time</option>

              {times.map((time) => (
                <option key={time.id} value={time.start}>
                  {time.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">To:</label>

            <select
              name="to"
              value={formData.to}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-400 "
            >
              <option value="">Select Time</option>

              {times.map((time) => (
                <option key={time.id} value={time.end}>
                  {time.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="h-7.5 rounded-full border border-gray-400 bg-transparent font-[Poppins] text-[11px] lg:text-xs xl:text-sm text-gray-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={isSubmitting}
            className="inline-flex h-7.5 items-center justify-center gap-1.5 rounded-full bg-parent-green font-[Poppins] text-[11px] lg:text-xs xl:text-sm text-bone disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={12} className="animate-spin" />}
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditScheduleModal;
