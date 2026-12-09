import React from "react";
import { Loader2 } from "lucide-react";

const AddScheduleModal = ({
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
  onAdd,
  isSubmitting = false,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-5">
      <div className="bg-bone flex w-full max-w-md flex-col gap-1 rounded-2xl bg- p-5">
        {/* Header */}
        <div className="mb-3">
          <h2 className="font-[Poppins] text-sm text-parent-green">
            Add Schedule
          </h2>
          <p className="mt-1 font-[Poppins] text-2xs text-gray-500">
            {gradeLevel} • {section} • S.Y. {schoolYear}
          </p>
        </div>
        {/* Subject */}
        <div className="flex flex-col gap-1">
          <label className="font-[Poppins] text-2xs text-gray-600">
            Subject:
          </label>
          <select
            name="subject"
            value={formData.subject}
            onChange={onChange}
            className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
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
            className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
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
          {/* Day */}
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              Day:
            </label>
            <select
              name="day"
              value={formData.day}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
            >
              <option value="">Select Day</option>
              {days.map((day) => (
                <option key={day.id} value={day.id}>
                  {day.name}
                </option>
              ))}
            </select>
          </div>
          {/* Room */}
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              Room:
            </label>
            <select
              name="room"
              value={formData.room}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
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
          {/* From */}
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">
              From:
            </label>
            <select
              name="from"
              value={formData.from}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
            >
              <option value="">Select Time</option>
              {times.map((time) => (
                <option key={time.id} value={time.start}>
                  {time.startLabel}
                </option>
              ))}
            </select>
          </div>
          {/* To */}
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-2xs text-gray-600">To:</label>
            <select
              name="to"
              value={formData.to}
              onChange={onChange}
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 py-1 text-left font-[Poppins] text-2xs leading-none text-gray-600 "
            >
              <option value="">Select Time</option>
              {times.map((time) => (
                <option key={time.id} value={time.end}>
                  {time.endLabel}
                </option>
              ))}
            </select>
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-parent-accent/25 px-4 py-2 font-[Poppins] text-2xs text-gray-600 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onAdd}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-parent-green px-4 py-2 font-[Poppins] text-2xs text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={12} className="animate-spin" />}
            {isSubmitting ? "Adding..." : "Add Schedule"}
          </button>
        </div>
      </div>
    </div>
  );
};
export default AddScheduleModal;
