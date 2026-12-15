"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  MessageSquareHeart,
  Send,
  Users,
  XCircle,
} from "lucide-react";
import {
  createWish,
  fetchWishes,
  subscribeToWishes,
  WishRejectedError,
  type AttendanceStatus,
  type RsvpWish,
} from "@/lib/supabase";
import { SectionDivider } from "./BotanicalOrnament";

interface RsvpSectionProps {
  defaultGuestName: string;
}

function formatRelativeTime(isoDate: string): string {
  const diffSec = Math.max(
    0,
    Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000)
  );
  if (diffSec < 60) return "Baru saja";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  return new Date(isoDate).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const ATTENDANCE_BADGE: Record<
  AttendanceStatus,
  { label: string; className: string }
> = {
  hadir: {
    label: "Hadir",
    className: "bg-sage/15 text-sage border-sage/30",
  },
  tidak_hadir: {
    label: "Tidak Hadir",
    className: "bg-rose-900/10 text-rose-800 border-rose-800/20",
  },
  ragu: {
    label: "Masih Ragu",
    className: "bg-amber-900/10 text-amber-800 border-amber-800/20",
  },
};

export function RsvpSection({ defaultGuestName }: RsvpSectionProps) {
  const [wishes, setWishes] = useState<RsvpWish[]>([]);
  const [guestName, setGuestName] = useState(
    defaultGuestName === "Tamu Undangan" ? "" : defaultGuestName
  );
  const [attendance, setAttendance] = useState<AttendanceStatus>("hadir");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (defaultGuestName && defaultGuestName !== "Tamu Undangan") {
      setGuestName(defaultGuestName);
    }
  }, [defaultGuestName]);

  useEffect(() => {
    let active = true;
    fetchWishes().then((data) => {
      if (active) setWishes(data);
    });

    const unsubscribe = subscribeToWishes((incoming) => {
      setWishes((prev) =>
        prev.some((w) => w.id === incoming.id) ? prev : [incoming, ...prev]
      );
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const stats = useMemo(() => {
    return wishes.reduce(
      (acc, w) => {
        if (w.attendance === "hadir") {
          acc.hadir += 1;
          acc.totalGuests += w.guest_count || 1;
        } else if (w.attendance === "tidak_hadir") {
          acc.tidakHadir += 1;
        } else {
          acc.ragu += 1;
        }
        return acc;
      },
      { hadir: 0, tidakHadir: 0, ragu: 0, totalGuests: 0 }
    );
  }, [wishes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (guestName.trim().length < 2) {
      setErrorMsg("Mohon masukkan nama Anda (minimal 2 karakter).");
      return;
    }
    if (message.trim().length < 3) {
      setErrorMsg("Mohon tuliskan ucapan atau doa untuk kedua mempelai.");
      return;
    }

    setSubmitting(true);
    try {
      const saved = await createWish({
        guest_name: guestName,
        attendance,
        guest_count: attendance === "hadir" ? guestCount : 1,
        message,
      });

      setWishes((prev) =>
        prev.some((w) => w.id === saved.id) ? prev : [saved, ...prev]
      );
      setMessage("");
      setSubmittedNotice(true);
      window.setTimeout(() => setSubmittedNotice(false), 4000);
    } catch (err) {
      setErrorMsg(
        err instanceof WishRejectedError
          ? err.message
          : "Terjadi kendala saat mengirim ucapan. Silakan coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative px-6 py-20 bg-ivory paper-texture"
    >
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
            RSVP &amp; Wishes
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Konfirmasi &amp; Buku Tamu
          </h2>
          <SectionDivider />
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Konfirmasikan kehadiran Anda dan berikan ucapan serta doa terbaik
            untuk mengiringi langkah baru kami.
          </p>
        </motion.div>

        {/* Attendance Counters */}
        <div className="mt-7 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl bg-sage/12 border border-sage/25 py-3 px-2">
            <p className="font-serif text-2xl font-bold text-sage">
              {stats.hadir}
            </p>
            <p className="text-[11px] font-medium text-sage">Hadir</p>
          </div>
          <div className="rounded-2xl bg-rose-900/8 border border-rose-900/15 py-3 px-2">
            <p className="font-serif text-2xl font-bold text-rose-800">
              {stats.tidakHadir}
            </p>
            <p className="text-[11px] font-medium text-rose-800">Tidak Hadir</p>
          </div>
          <div className="rounded-2xl bg-amber-900/8 border border-amber-900/15 py-3 px-2">
            <p className="font-serif text-2xl font-bold text-amber-800">
              {stats.ragu}
            </p>
            <p className="text-[11px] font-medium text-amber-800">Masih Ragu</p>
          </div>
        </div>

        {/* RSVP Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 rounded-3xl border border-sand bg-linen/75 p-5 sm:p-6 shadow-xs space-y-4"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-semibold text-espresso mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Contoh: Karsoe Dev"
              maxLength={80}
              required
              className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-espresso mb-1.5">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "hadir" as const, label: "Hadir", icon: CheckCircle2 },
                {
                  value: "tidak_hadir" as const,
                  label: "Absen",
                  icon: XCircle,
                },
                { value: "ragu" as const, label: "Ragu", icon: HelpCircle },
              ].map((opt) => {
                const Icon = opt.icon;
                const selected = attendance === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAttendance(opt.value)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-2 text-xs font-medium transition-all cursor-pointer ${
                      selected
                        ? "border-espresso bg-espresso text-ivory shadow-xs"
                        : "border-sand bg-ivory text-muted hover:border-gold"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {attendance === "hadir" && (
            <div>
              <label
                htmlFor="rsvp-count"
                className="flex items-center gap-1.5 text-xs font-semibold text-espresso mb-1.5"
              >
                <Users className="w-3.5 h-3.5 text-gold" />
                Jumlah Tamu
              </label>
              <select
                id="rsvp-count"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Orang
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-xs font-semibold text-espresso mb-1.5"
            >
              Ucapan &amp; Doa
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan & doa terbaik untuk kedua mempelai..."
              maxLength={600}
              required
              className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-700 font-medium">{errorMsg}</p>
          )}

          {submittedNotice && (
            <div className="rounded-xl bg-sage/15 border border-sage/30 px-4 py-2.5 text-xs text-sage font-medium">
              Terima kasih! Konfirmasi kehadiran &amp; ucapan Anda telah tercatat.
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso py-3 px-6 text-xs font-semibold uppercase tracking-wider text-ivory shadow-md transition-all hover:bg-gold disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? "Mengirim..." : "Kirim Ucapan & RSVP"}</span>
          </button>
        </form>

        {/* Live Wishes List */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-espresso">
              <MessageSquareHeart className="w-5 h-5 text-gold" />
              <span>Ucapan Tamu ({wishes.length})</span>
            </h3>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {wishes.map((wish) => {
                const badge = ATTENDANCE_BADGE[wish.attendance];
                return (
                  <motion.div
                    key={wish.id}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="rounded-2xl border border-sand bg-ivory p-4 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-espresso text-gold-light font-serif text-sm font-semibold shrink-0">
                        {getInitials(wish.guest_name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-sm text-espresso truncate">
                            {wish.guest_name}
                          </p>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${badge.className}`}
                          >
                            {badge.label}
                            {wish.attendance === "hadir" &&
                              wish.guest_count > 1 &&
                              ` · ${wish.guest_count} org`}
                          </span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-ink/90 leading-relaxed whitespace-pre-line break-words">
                          {wish.message}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 text-[10px] text-muted">
                          <Clock className="w-3 h-3" />
                          <span>{formatRelativeTime(wish.created_at)}</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
