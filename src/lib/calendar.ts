import { WEDDING_DATA } from "@/data/wedding";

function toGoogleCalendarStamp(iso: string): string {
  const date = new Date(iso);
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function getGoogleCalendarUrl(): string {
  const start = toGoogleCalendarStamp(WEDDING_DATA.weddingDateIso);
  const end = toGoogleCalendarStamp(WEDDING_DATA.weddingEndIso);
  const title = encodeURIComponent(`Pernikahan ${WEDDING_DATA.coupleTitle}`);
  const details = encodeURIComponent(
    `Undangan Pernikahan ${WEDDING_DATA.bride.fullName} & ${WEDDING_DATA.groom.fullName}. Kehadiran dan doa restu Anda adalah kebahagiaan bagi kami.`
  );
  const location = encodeURIComponent(
    `${WEDDING_DATA.events[0].venueName}, ${WEDDING_DATA.events[0].address}`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const start = toGoogleCalendarStamp(WEDDING_DATA.weddingDateIso);
  const end = toGoogleCalendarStamp(WEDDING_DATA.weddingEndIso);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//UndanganDigital//Wedding//ID",
    "BEGIN:VEVENT",
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Pernikahan ${WEDDING_DATA.coupleTitle}`,
    `LOCATION:${WEDDING_DATA.events[0].venueName}, ${WEDDING_DATA.events[0].address}`,
    `DESCRIPTION:Akad Nikah & Resepsi Pernikahan ${WEDDING_DATA.coupleTitle}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `save-the-date-${WEDDING_DATA.slug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
