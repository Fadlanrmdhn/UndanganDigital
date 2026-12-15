"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { MonogramCrest, SectionDivider } from "@/components/BotanicalOrnament";

const DEFAULT_GUESTS = `Karsoe Dev
Bpk. Budi Santoso & Keluarga
Nadia & Dimas
Tim Kreatif Studio`;

export default function GuestLinkGeneratorPage() {
  const [baseUrl, setBaseUrl] = useState("https://undangan-anda.vercel.app");
  const [guestListInput, setGuestListInput] = useState(DEFAULT_GUESTS);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedWaIndex, setCopiedWaIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const guests = useMemo(() => {
    return guestListInput
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }, [guestListInput]);

  const buildUrl = (name: string) => {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    return `${cleanBase}/?to=${encodeURIComponent(name)}`;
  };

  const buildWhatsAppMessage = (name: string) => {
    const link = buildUrl(name);
    return [
      `Kepada Yth.`,
      `Bapak/Ibu/Saudara/i *${name}*`,
      ``,
      `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:`,
      ``,
      `*${WEDDING_DATA.coupleTitle}*`,
      `📅 ${WEDDING_DATA.weddingDateDisplay}`,
      `📍 ${WEDDING_DATA.events[0].venueName}, ${WEDDING_DATA.city}`,
      ``,
      `Berikut tautan undangan digital kami:`,
      link,
      ``,
      `Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
      ``,
      `Terima kasih,`,
      `*${WEDDING_DATA.coupleTitle}*`,
    ].join("\n");
  };

  const handleCopy = async (text: string, idx: number, isWa: boolean) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }

    if (isWa) {
      setCopiedWaIndex(idx);
      window.setTimeout(() => setCopiedWaIndex(null), 2000);
    } else {
      setCopiedIndex(idx);
      window.setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-ivory paper-texture text-ink px-4 sm:px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-sand bg-ivory px-4 py-2 text-xs font-medium text-espresso hover:border-gold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Undangan</span>
        </Link>

        <header className="mt-8 text-center">
          <MonogramCrest monogram={WEDDING_DATA.monogram} />
          <p className="mt-4 text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
            SaaS Guest Personalization Tool
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Generator Link Tamu Undangan
          </h1>
          <SectionDivider />
          <p className="text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed">
            Buat tautan undangan personal secara massal menggunakan parameter{" "}
            <code className="rounded bg-linen px-1.5 py-0.5 text-xs text-espresso font-mono">
              ?to=Nama%20Tamu
            </code>{" "}
            dan kirim langsung via WhatsApp dengan teks undangan otomatis.
          </p>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sand bg-ivory p-6 shadow-xs space-y-5">
            <div>
              <label
                htmlFor="base-url"
                className="block text-xs font-semibold text-espresso mb-1.5"
              >
                Domain Website Undangan
              </label>
              <input
                id="base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="w-full rounded-xl border border-sand bg-linen/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="guest-names"
                className="flex items-center justify-between text-xs font-semibold text-espresso mb-1.5"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gold" />
                  Daftar Nama Tamu (1 nama per baris)
                </span>
                <span className="text-muted font-normal">
                  {guests.length} tamu
                </span>
              </label>
              <textarea
                id="guest-names"
                rows={8}
                value={guestListInput}
                onChange={(e) => setGuestListInput(e.target.value)}
                placeholder="Masukkan nama tamu, satu per baris..."
                className="w-full rounded-xl border border-sand bg-linen/60 px-3.5 py-3 text-sm text-ink focus:border-gold focus:outline-none resize-y"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-sand bg-linen/70 p-6 shadow-xs flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-espresso">
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Daftar Link Siap Kirim</span>
              </h2>
            </div>

            {guests.length === 0 ? (
              <p className="text-xs text-muted my-auto text-center py-8">
                Ketik minimal satu nama tamu di kolom sebelah kiri.
              </p>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {guests.map((guest, idx) => {
                  const link = buildUrl(guest);
                  const waText = buildWhatsAppMessage(guest);
                  const waHref = `https://wa.me/?text=${encodeURIComponent(waText)}`;
                  return (
                    <div
                      key={`${guest}-${idx}`}
                      className="rounded-2xl border border-sand bg-ivory p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-espresso truncate">
                          {guest}
                        </p>
                        <Link
                          href={`/?to=${encodeURIComponent(guest)}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-gold hover:underline shrink-0"
                        >
                          <span>Preview</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>

                      <p className="text-[11px] font-mono text-muted truncate bg-linen/70 rounded-lg px-2.5 py-1.5">
                        {link}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(link, idx, false)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1.5 text-[11px] font-medium text-espresso hover:border-gold transition-colors cursor-pointer"
                        >
                          {copiedIndex === idx ? (
                            <>
                              <Check className="w-3 h-3 text-sage" />
                              <span>Link Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Salin Link</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(waText, idx, true)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1.5 text-[11px] font-medium text-espresso hover:border-gold transition-colors cursor-pointer"
                        >
                          {copiedWaIndex === idx ? (
                            <>
                              <Check className="w-3 h-3 text-sage" />
                              <span>Teks WA Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Salin Teks WA</span>
                            </>
                          )}
                        </button>

                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-[11px] font-semibold text-ivory hover:bg-espresso transition-colors"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Kirim WA</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
