export type AttendanceStatus = "hadir" | "tidak_hadir" | "ragu";

export interface RsvpWish {
  id: string;
  guest_name: string;
  attendance: AttendanceStatus;
  guest_count: number;
  message: string;
  created_at: string;
}
