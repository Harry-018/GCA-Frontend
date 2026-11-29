export const ANNOUNCEMENT_TIME_RANGE_LABEL = "6:00 AM to 6:00 PM";

const START_HOUR = 6;
const END_HOUR = 18;

export const ANNOUNCEMENT_TIME_OPTIONS = Array.from(
  { length: (END_HOUR - START_HOUR) * 2 + 1 },
  (_, index) => {
    const totalMinutes = START_HOUR * 60 + index * 30;
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;

    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  },
);

export const normalizeAnnouncementTime = (value) => {
  if (!value) return "";

  const match = String(value).match(/^(\d{1,2}):(\d{2})/);

  if (!match) return "";

  const hour = Number(match[1]);

  if (hour < 0 || hour > 23) return "";

  return `${String(hour).padStart(2, "0")}:${match[2]}`;
};

export const formatAnnouncementTime = (value) => {
  const time = normalizeAnnouncementTime(value);

  if (!time) return "";

  const [hour, minute] = time.split(":").map(Number);
  const date = new Date();

  date.setHours(hour, minute);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
};

export const isAllowedAnnouncementTime = (value) =>
  ANNOUNCEMENT_TIME_OPTIONS.includes(normalizeAnnouncementTime(value));
