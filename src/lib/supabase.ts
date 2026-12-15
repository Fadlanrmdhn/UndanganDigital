import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { WEDDING_DATA } from "@/data/wedding";
import type { AttendanceStatus, RsvpWish } from "@/lib/rsvp";

export type { AttendanceStatus, RsvpWish };

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

const LOCAL_STORAGE_KEY = `undangan_wishes_${WEDDING_DATA.slug}_v1`;

export const INITIAL_SAMPLE_WISHES: RsvpWish[] = [
  {
    id: "seed-1",
    guest_name: "Karsoe Dev",
    attendance: "hadir",
    guest_count: 2,
    message:
      "Barakallahu lakuma wa baraka 'alaikuma! Selamat menempuh hidup baru Alya & Hakim. Semoga menjadi keluarga sakinah, mawaddah, warahmah selamanya.",
    created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    id: "seed-2",
    guest_name: "Nadia & Dimas",
    attendance: "hadir",
    guest_count: 2,
    message:
      "MasyaAllah akhirnya hari bahagia yang ditunggu-tunggu tiba juga! Tidak sabar hadir dan merayakan cinta kalian berdua di Plataran.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: "seed-3",
    guest_name: "Dr. Rina Kusuma",
    attendance: "hadir",
    guest_count: 1,
    message:
      "Selamat berbahagia untuk Alya dan Hakim. Semoga selalu dilimpahkan keberkahan, kebahagiaan, dan keharmonisan rumah tangga.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "seed-4",
    guest_name: "Raka Pratama (Bandung)",
    attendance: "tidak_hadir",
    guest_count: 1,
    message:
      "Mohon maaf belum bisa hadir langsung karena tugas di luar kota, namun doa terbaik kami selalu menyertai langkah baru kalian berdua!",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
];

function readLocalWishes(): RsvpWish[] {
  if (typeof window === "undefined") return INITIAL_SAMPLE_WISHES;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(INITIAL_SAMPLE_WISHES)
      );
      return INITIAL_SAMPLE_WISHES;
    }
    const parsed = JSON.parse(raw) as RsvpWish[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_SAMPLE_WISHES;
  } catch {
    return INITIAL_SAMPLE_WISHES;
  }
}

function writeLocalWishes(wishes: RsvpWish[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchWishes(): Promise<RsvpWish[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("rsvp_wishes")
      .select("id, guest_name, attendance, guest_count, message, created_at")
      .eq("slug", WEDDING_DATA.slug)
      .order("created_at", { ascending: false })
      .limit(100);

    if (!error && data) {
      return data as RsvpWish[];
    }
  }
  return readLocalWishes();
}

export class WishRejectedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WishRejectedError";
  }
}

export async function createWish(input: {
  guest_name: string;
  attendance: AttendanceStatus;
  guest_count: number;
  message: string;
}): Promise<RsvpWish> {
  const cleanName = input.guest_name.trim().slice(0, 80);
  const cleanMessage = input.message.trim().slice(0, 600);
  const count = Math.min(10, Math.max(1, Number(input.guest_count) || 1));

  // Writes go through the server route, which holds the only key allowed to
  // insert and enforces the per-IP rate limit. The anon key in the bundle can
  // only read.
  if (isSupabaseConfigured) {
    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guest_name: cleanName,
        attendance: input.attendance,
        guest_count: count,
        message: cleanMessage,
      }),
    });

    if (res.status === 429) {
      throw new WishRejectedError(
        "Terlalu banyak ucapan dikirim dari perangkat ini. Coba lagi nanti."
      );
    }
    if (res.ok) {
      return (await res.json()) as RsvpWish;
    }
    if (res.status !== 503) {
      throw new WishRejectedError(
        "Ucapan ditolak. Periksa nama dan pesan Anda, lalu coba lagi."
      );
    }
    // 503 = server storage not configured (missing SUPABASE_SERVICE_ROLE_KEY); fall back to local.
  }

  const localWish: RsvpWish = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    guest_name: cleanName,
    attendance: input.attendance,
    guest_count: count,
    message: cleanMessage,
    created_at: new Date().toISOString(),
  };

  const existing = readLocalWishes();
  writeLocalWishes([localWish, ...existing]);
  return localWish;
}

export function subscribeToWishes(
  onInsert: (wish: RsvpWish) => void
): () => void {
  const supabase = getSupabaseClient();
  if (!supabase) return () => {};

  const channel = supabase
    .channel(`rsvp_wishes_${WEDDING_DATA.slug}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "rsvp_wishes",
        filter: `slug=eq.${WEDDING_DATA.slug}`,
      },
      (payload) => {
        if (payload.new) {
          onInsert(payload.new as RsvpWish);
        }
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
