import React from "react";
import { CalendarDays, Loader2, Search } from "lucide-react";

const AttendanceToolbar = ({
  studentName,
  setStudentName,
  selectedDate,
  setSelectedDate,
  onSearch,
  onSave,
  onReport,
  saving = false,
}) => {
  return (
    <div className="flex w-full flex-col gap-2 rounded-2xl border border-parent-accent/15 bg-bone px-3 py-3 sm:px-4 md:flex-row md:items-center md:justify-between md:gap-3">
      <div className="flex w-full items-center gap-1.5 sm:gap-2 md:w-80 lg:w-96">
        <div className="relative min-w-0 flex-1">
          <Search
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 sm:left-3 sm:size-4"
          />
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Search Students"
            className="h-9 w-full min-w-0 rounded-xl border border-gray-400 bg-transparent pl-7 pr-2 text-[9px] text-gray-600 outline-none placeholder:text-gray-500 focus:border-parent-green sm:h-8 sm:pl-9 sm:pr-3 sm:text-xs"
          />
        </div>

        <button
          type="button"
          onClick={onSearch}
          className="h-9 shrink-0 rounded-xl cursor-pointer bg-gray-400 px-2.5 text-[9px] font-[PoppinsBold] text-white transition-colors hover:bg-parent-green sm:h-8 sm:px-4 sm:text-xs"
        >
          search
        </button>
      </div>

      <div className="flex w-full shrink-0 items-center gap-1.5 sm:gap-2 md:w-auto">
        <div className="relative min-w-0 flex-1 sm:flex-initial">
          <CalendarDays
            size={12}
            className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 sm:left-3 sm:size-4"
          />

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="h-9 w-full min-w-0 rounded-xl border border-gray-400 bg-transparent pl-6 pr-2 text-[9px] text-gray-600 outline-none focus:border-parent-green sm:h-8 sm:w-40 sm:pl-9 sm:pr-3 sm:text-xs"
          />
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-parent-green px-2.5 text-[9px] font-[PoppinsBold] text-white transition-colors hover:bg-parent-accent cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:px-5 sm:text-xs"
        >
          {saving && <Loader2 size={12} className="animate-spin" />}
          {saving ? "SAVING..." : "SAVE"}
        </button>

        <button
          type="button"
          onClick={onReport}
          className="h-9 shrink-0 rounded-xl border border-gray-400 bg-transparent px-2 text-[9px] font-[PoppinsBold] text-gray-500 cursor-pointer transition-colors hover:border-parent-green hover:text-parent-green sm:h-8 sm:px-4 sm:text-xs"
        >
          REPORT
        </button>
      </div>
    </div>
  );
};

export default AttendanceToolbar;
