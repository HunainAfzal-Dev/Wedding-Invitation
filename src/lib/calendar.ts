import { WeddingEvent } from "@/types/wedding";

function resolveEndIso(isoStart: string, isoEnd: string): string {
  if (isoEnd.trim()) return isoEnd;
  const startDate = new Date(isoStart);
  if (Number.isNaN(startDate.getTime())) return isoStart;
  return new Date(startDate.getTime() + 3 * 60 * 60 * 1000).toISOString();
}

function toIcsTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "20271006T070000Z";
  }
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildGoogleCalendarUrl(
  event: WeddingEvent,
  monogram: string
): string {
  const start = toIcsTimestamp(event.isoStart);
  const end = toIcsTimestamp(resolveEndIso(event.isoStart, event.isoEnd));
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${monogram} — ${event.title}`,
    dates: `${start}/${end}`,
    details: `${event.title} (${event.dateDisplay} - ${event.timeDisplay})`,
    location: event.venueName,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadEventIcs(
  event: WeddingEvent,
  monogram: string
): void {
  const start = toIcsTimestamp(event.isoStart);
  const end = toIcsTimestamp(resolveEndIso(event.isoStart, event.isoEnd));
  const now = toIcsTimestamp(new Date().toISOString());

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Urdu Wedding Invitation//UR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@wedding.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${monogram} — ${event.title}`)}`,
    `LOCATION:${escapeIcsText(event.venueName)}`,
    `DESCRIPTION:${escapeIcsText(`${event.dateDisplay} • ${event.timeDisplay}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
