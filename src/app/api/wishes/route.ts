import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { WEDDING_DATA } from "@/data/wedding";
import type { AttendanceStatus, RsvpWish } from "@/lib/rsvp";

export const runtime = "nodejs";

const ATTENDANCE: readonly AttendanceStatus[] = ["hadir", "tidak_hadir", "ragu"];

function clientIp(req: NextRequest): string {
  // Set by the platform (Vercel/Netlify), not by the caller, so it cannot be spoofed.
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function reject(status: number, error: string) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return reject(503, "Penyimpanan ucapan belum dikonfigurasi.");
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return reject(400, "Permintaan tidak valid.");
  }
  if (typeof body !== "object" || body === null) {
    return reject(400, "Permintaan tidak valid.");
  }

  const { guest_name, attendance, guest_count, message } = body as Record<
    string,
    unknown
  >;

  const name = typeof guest_name === "string" ? guest_name.trim() : "";
  const text = typeof message === "string" ? message.trim() : "";
  const count = Number(guest_count);

  if (name.length < 2 || name.length > 80) {
    return reject(400, "Nama harus 2-80 karakter.");
  }
  if (text.length < 2 || text.length > 600) {
    return reject(400, "Ucapan harus 2-600 karakter.");
  }
  if (!ATTENDANCE.includes(attendance as AttendanceStatus)) {
    return reject(400, "Status kehadiran tidak valid.");
  }
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    return reject(400, "Jumlah tamu harus 1-10.");
  }

  // Service role bypasses RLS, so the database function is the only thing
  // standing between this route and the table. It checks the rate limit itself.
  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.rpc("submit_wish", {
    p_slug: WEDDING_DATA.slug,
    p_guest_name: name,
    p_attendance: attendance,
    p_guest_count: count,
    p_message: text,
    p_ip: clientIp(req),
  });

  if (error) {
    if (error.message.includes("rate_limited")) {
      return reject(429, "Terlalu banyak ucapan. Coba lagi nanti.");
    }
    return reject(400, "Ucapan ditolak.");
  }

  return NextResponse.json(data as RsvpWish);
}
