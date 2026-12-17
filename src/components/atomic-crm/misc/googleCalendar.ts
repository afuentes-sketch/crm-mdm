const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/render";
const EVENT_DURATION_MS = 60 * 60 * 1000;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export interface CalendarEventInput {
  title: string;
  /** "YYYY-MM-DD" for an all-day event, or an ISO date-time for a one-hour event */
  date: string;
  details?: string;
}

const compactDate = (date: string): string => date.replaceAll("-", "");

const nextDay = (date: string): string => {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
};

const compactDateTime = (date: Date): string =>
  date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

const eventDates = (date: string): string | null => {
  if (DATE_ONLY.test(date)) {
    return `${compactDate(date)}/${compactDate(nextDay(date))}`;
  }
  const start = new Date(date);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(start.getTime() + EVENT_DURATION_MS);
  return `${compactDateTime(start)}/${compactDateTime(end)}`;
};

/**
 * Link that opens Google Calendar with a new event already filled in, so the
 * user only has to save it. No Google account is connected to the CRM.
 * Returns null when the date cannot be read.
 */
export const getGoogleCalendarUrl = ({
  title,
  date,
  details,
}: CalendarEventInput): string | null => {
  const dates = eventDates(date);
  if (!dates) return null;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
  });
  if (details) params.set("details", details);
  return `${GOOGLE_CALENDAR_URL}?${params.toString()}`;
};
