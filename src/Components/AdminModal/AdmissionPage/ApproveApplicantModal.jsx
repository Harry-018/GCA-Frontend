import React from "react";
import { Loader2 } from "lucide-react";

import {
  FROM_TIME_OPTIONS,
  TO_TIME_OPTIONS,
  formatTime,
} from "../../../lib/scheduleTimes.js";

const ApproveApplicantModal = ({
  applicant,
  schedule = { date: "", from: "", to: "" },
  onScheduleChange,
  onCancel,
  onApprove,
  title = "Approve Applicant",
  purpose = applicant?.purpose || "Enrollment & Assessment",
  email = applicant?.email || "-",
  scheduleTitle = "Submission and assessment schedule:",
  cancelLabel = "Cancel",
  approveLabel = "Approve",
  usedTimes = new Set(),
  availabilityLoading = false,
  availabilityError = false,
  canApprove,
  isApproving = false,
}) => {
  if (!applicant) return null;

  const isScheduleComplete =
    Boolean(schedule.date) &&
    Boolean(schedule.from) &&
    Boolean(schedule.to) &&
    schedule.to > schedule.from;

  const availabilityBlocked =
    !schedule.date || availabilityLoading || availabilityError;

  const hasBookedSelection =
    usedTimes.has(schedule.from) || usedTimes.has(schedule.to);

  const isApproveEnabled = canApprove ?? isScheduleComplete;
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4">
      <div className="w-full max-w-102.5 rounded-2xl bg-bone px-6 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
        <h2 className="text-base font-[Poppins] text-parent-green">
          {title}
        </h2>

        <div className="flex flex-col gap-2 py-6 text-xs text-gray-600">
          <div className="grid grid-cols-[105px_1fr]">
            <span>Send confirmation to:</span>
            <span className="font-[Poppins] text-gray-700">{email}</span>
          </div>

          <div className="grid grid-cols-[105px_1fr]">
            <span>Purpose:</span>
            <span className="font-[Poppins] text-gray-700">{purpose}</span>
          </div>
        </div>

        <div>
          <h3 className="pb-3 text-sm font-[Poppins] text-parent-green">
            {scheduleTitle}
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div>
              <label className="block pb-1 text-[11px] lg:text-xs xl:text-sm text-gray-600">
                Select Date:
              </label>

              <input
                type="date"
                min={today}
                value={schedule.date}
                onChange={(event) =>
                  onScheduleChange("date", event.target.value)
                }
                className="h-8 w-full rounded-lg border border-gray-400 bg-transparent px-2 text-center text-[11px] lg:text-xs xl:text-sm text-gray-600 outline-none"
              />
            </div>

            <div>
              <label className="block pb-1 text-[11px] lg:text-xs xl:text-sm text-gray-600">
                From:
              </label>

              <select
                value={schedule.from}
                disabled={availabilityBlocked}
                onChange={(event) => {
                  const fromTime = event.target.value;

                  onScheduleChange("from", fromTime);

                  if (
                    schedule.to &&
                    (schedule.to <= fromTime || usedTimes.has(schedule.to))
                  ) {
                    onScheduleChange("to", "");
                  }
                }}
                className="h-8 w-full rounded-lg border border-gray-400 bg-transparent px-2 py-0 text-start text-[11px] lg:text-xs xl:text-sm leading-8 text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">select time</option>

                {FROM_TIME_OPTIONS.map((time) => {
                  const isTaken = usedTimes.has(time);

                  return (
                    <option key={time} value={time} disabled={isTaken}>
                      {formatTime(time)}
                      {isTaken ? " (booked)" : ""}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block pb-1 text-[11px] lg:text-xs xl:text-sm text-gray-600">
                To:
              </label>

              <select
                value={schedule.to}
                disabled={availabilityBlocked || !schedule.from}
                onChange={(event) => onScheduleChange("to", event.target.value)}
                className="h-8 w-full rounded-lg border border-gray-400 bg-transparent px-2 py-0 text-start text-[11px] lg:text-xs xl:text-sm leading-8 text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">select time</option>

                {TO_TIME_OPTIONS.filter(
                  (time) => !schedule.from || time > schedule.from,
                ).map((time) => {
                  const isTaken = usedTimes.has(time);

                  return (
                    <option key={time} value={time} disabled={isTaken}>
                      {formatTime(time)}
                      {isTaken ? " (booked)" : ""}
                    </option>
                  );
                })}
              </select>
            </div>

            {availabilityLoading && schedule.date && (
              <p className="col-span-full text-[11px] text-gray-500">
                Checking booked times for this date...
              </p>
            )}

            {availabilityError && schedule.date && (
              <p className="col-span-full text-[11px] text-red-600">
                Could not check availability for this date. Please try again.
              </p>
            )}

            {hasBookedSelection && !availabilityLoading && !availabilityError && (
              <p className="col-span-full text-[11px] text-red-600">
                A selected time is already booked on this date. Choose another
                time.
              </p>
            )}

            {!schedule.date && !availabilityLoading && !availabilityError && (
              <p className="col-span-full text-[11px] text-gray-500">
                Select a date first to see the available times.
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-7">
          <button
            type="button"
            onClick={onCancel}
            disabled={isApproving}
            className="rounded-full border border-gray-400 px-8 py-2 text-xs text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onApprove}
            disabled={!isApproveEnabled || isApproving}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-parent-green px-8 py-2 text-xs font-[Poppins] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-parent-accent"
          >
            {isApproving && <Loader2 size={14} className="animate-spin" />}
            {isApproving ? "Approving..." : approveLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApproveApplicantModal;
