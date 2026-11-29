const TIME_OPTIONS = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
];

export const FROM_TIME_OPTIONS = TIME_OPTIONS.slice(0, -1);
export const TO_TIME_OPTIONS = TIME_OPTIONS.slice(1);

export const formatTime = (time) => {
  const [hour, minute] = String(time).split(":").map(Number);

  const period = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 === 0 ? 12 : hour % 12;

  return `${String(formattedHour).padStart(2, "0")}:${String(minute).padStart(
    2,
    "0",
  )} ${period}`;
};

export const normalizeTime = (value) => {
  if (!value) return "";

  const text = String(value).trim();
  const twentyFourHour = text.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);

  if (twentyFourHour) {
    const hour = Number(twentyFourHour[1]);

    if (hour < 0 || hour > 23) return text;

    return `${String(hour).padStart(2, "0")}:${twentyFourHour[2]}`;
  }

  const twelveHour = text.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (twelveHour) {
    let hour = Number(twelveHour[1]);
    const minute = twelveHour[2];
    const period = twelveHour[3].toUpperCase();

    if (hour < 1 || hour > 12) return text;

    if (period === "AM" && hour === 12) hour = 0;
    if (period === "PM" && hour !== 12) hour += 12;

    return `${String(hour).padStart(2, "0")}:${minute}`;
  }

  // Handles less common backend formats such as "08:00:00.000Z".
  const looseMatch = text.match(/^(\d{1,2}):(\d{2})/);

  if (looseMatch) {
    const hour = Number(looseMatch[1]);

    if (hour >= 0 && hour <= 23) {
      return `${String(hour).padStart(2, "0")}:${looseMatch[2]}`;
    }
  }

  return text;
};

const normalizeDate = (value) => {
  if (!value) return "";

  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);

  return match ? match[1] : "";
};

export const getUsedScheduleTimes = (applicants = [], date = "") => {
  const usedTimes = new Set();

  if (!date) return usedTimes;

  applicants.forEach((applicant) => {
    const applicantDate = normalizeDate(
      applicant?.sub_date ?? applicant?.schedule_date ?? applicant?.date,
    );

    // If the backend did not return a schedule date, trust the date filter it
    // was called with; otherwise ignore records from a different day.
    if (applicantDate && applicantDate !== date) return;

    const from = normalizeTime(applicant?.from_time);
    const to = normalizeTime(applicant?.to_time);

    if (from) usedTimes.add(from);
    if (to) usedTimes.add(to);
  });

  return usedTimes;
};
