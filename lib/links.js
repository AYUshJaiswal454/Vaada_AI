// Helpers that turn an approved agent action into something the user can use
// immediately - without needing Gmail/Calendar OAuth.

export function gmailComposeUrl({ to = "", subject = "", body = "" }) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function toGCalDate(date) {
  // 20261218T103000Z format
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl({ title, start, durationMinutes = 30, details = "", attendees = [] }) {
  const s = start ? new Date(start) : new Date(Date.now() + 60 * 60 * 1000);
  const e = new Date(s.getTime() + (Number(durationMinutes) || 30) * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title || "Meeting",
    dates: `${toGCalDate(s)}/${toGCalDate(e)}`,
    details,
  });
  if (attendees.length) params.set("add", attendees.join(","));
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function icsFile({ title, start, durationMinutes = 30, details = "" }) {
  const s = start ? new Date(start) : new Date(Date.now() + 60 * 60 * 1000);
  const e = new Date(s.getTime() + (Number(durationMinutes) || 30) * 60 * 1000);
  const esc = (t) => String(t || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (m) => "\\" + m);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vaada AI//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@vaada-ai`,
    `DTSTAMP:${toGCalDate(new Date())}`,
    `DTSTART:${toGCalDate(s)}`,
    `DTEND:${toGCalDate(e)}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(details)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([lines.join("\r\n")], { type: "text/calendar" });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
