"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, CreditCard, Gift, Package, Wallet } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionDivider } from "./BotanicalOrnament";

type GiftTab = "bank" | "ewallet" | "physical";

export function GiftSection() {
  const [activeTab, setActiveTab] = useState<GiftTab>("bank");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback copy
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <section
      id="gift"
      className="relative px-6 py-20 bg-espresso text-ivory overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(200,173,127,0.16),transparent_55%)]" />

      <div className="relative z-10 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/20 border border-gold-light/35 text-gold-light mb-3">
            <Gift className="w-5 h-5" />
          </div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold-light font-semibold">
            Wedding Gift
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ivory">
            Amplop Digital
          </h2>
          <SectionDivider />
          <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
            {WEDDING_DATA.gifts.intro}
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mt-7 grid grid-cols-3 gap-1.5 rounded-2xl bg-ivory/10 p-1.5 backdrop-blur-sm border border-ivory/10">
          {[
            { id: "bank" as const, label: "Transfer Bank", icon: CreditCard },
            { id: "ewallet" as const, label: "E-Wallet", icon: Wallet },
            { id: "physical" as const, label: "Kirim Kado", icon: Package },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-gold text-espresso shadow-sm font-semibold"
                    : "text-ivory/75 hover:text-ivory"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="mt-6">
          {activeTab === "bank" && (
            <div className="space-y-4">
              {WEDDING_DATA.gifts.accounts.map((acc) => (
                <motion.div
                  key={acc.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative overflow-hidden rounded-2xl border border-gold-light/30 bg-gradient-to-br from-[#2B241E] to-[#1A1512] p-5 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider uppercase text-gold-light">
                      {acc.bankName}
                    </span>
                    <div className="w-8 h-6 rounded-md border border-gold-light/40 bg-gold-light/20" />
                  </div>

                  <p className="mt-5 font-mono text-xl sm:text-2xl tracking-[0.14em] text-ivory">
                    {acc.accountNumber}
                  </p>
                  <p className="mt-1.5 text-xs text-ivory/70">
                    a.n. {acc.accountHolder}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleCopy(acc.id, acc.accountNumber)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-ivory/12 hover:bg-gold hover:text-espresso border border-ivory/15 px-4 py-2 text-xs font-medium text-ivory transition-colors cursor-pointer"
                  >
                    {copiedId === acc.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Nomor Rekening Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Nomor Rekening</span>
                      </>
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "ewallet" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-gold-light/30 bg-ivory/8 p-6 text-center"
            >
              <p className="text-xs uppercase tracking-widest text-gold-light font-semibold">
                {WEDDING_DATA.gifts.eWallet.provider}
              </p>
              <p className="mt-3 font-mono text-2xl tracking-wider text-ivory">
                {WEDDING_DATA.gifts.eWallet.number}
              </p>
              <p className="mt-1 text-xs text-ivory/70">
                a.n. {WEDDING_DATA.gifts.eWallet.holder}
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopy("ewallet", WEDDING_DATA.gifts.eWallet.number)
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-gold-light transition-colors cursor-pointer"
              >
                {copiedId === "ewallet" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Nomor Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Nomor E-Wallet</span>
                  </>
                )}
              </button>
            </motion.div>
          )}

          {activeTab === "physical" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-gold-light/30 bg-ivory/8 p-6 text-center"
            >
              <p className="text-xs uppercase tracking-widest text-gold-light font-semibold">
                Alamat Pengiriman Kado
              </p>
              <p className="mt-3 font-serif text-lg font-medium text-ivory">
                {WEDDING_DATA.gifts.physicalGift.recipient}
              </p>
              <p className="mt-1 text-xs text-gold-light/90">
                {WEDDING_DATA.gifts.physicalGift.phone}
              </p>
              <p className="mt-3 text-xs sm:text-sm text-ivory/80 leading-relaxed">
                {WEDDING_DATA.gifts.physicalGift.address}
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    "address",
                    `${WEDDING_DATA.gifts.physicalGift.recipient} (${WEDDING_DATA.gifts.physicalGift.phone}) - ${WEDDING_DATA.gifts.physicalGift.address}`
                  )
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-gold-light transition-colors cursor-pointer"
              >
                {copiedId === "address" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Alamat Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Alamat</span>
                  </>
                )}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
