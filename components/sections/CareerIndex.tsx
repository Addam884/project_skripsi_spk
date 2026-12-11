"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAREER_PATHS } from "@/data/spkData";

export default function CareerIndex() {
  const [openId, setOpenId] = useState<string | null>("frontend");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="jalur-karier"
      className="border-t border-line bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
        {/* Header Section */}
        <div className="grid grid-cols-1 gap-4 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
              ALTERNATIF KEPUTUSAN
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              Indeks Jalur Karier
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Lima spesialisasi utama rekayasa perangkat lunak yang menjadi
              alternatif evaluasi dalam sistem. Klik salah satu peran untuk
              melihat area fokusnya.
            </p>
          </div>
        </div>

        {/* Daftar Baris Interaktif */}
        <div className="divide-y divide-line border-y border-line bg-surface">
          {CAREER_PATHS.map((career) => {
            const isOpen = openId === career.id;

            return (
              <div
                key={career.id}
                className={`transition-colors ${
                  isOpen ? "bg-accent-soft/30" : "hover:bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(career.id)}
                  className="flex w-full items-start justify-between gap-4 px-6 py-6 text-left sm:items-center"
                  aria-expanded={isOpen}
                >
                  <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center sm:gap-6">
                    <div className="flex items-center gap-3.5 sm:col-span-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isOpen ? "text-accent" : "text-muted"
                        }`}
                      >
                        {career.code}
                      </span>
                      <span className="font-heading text-lg font-bold text-ink">
                        {career.title}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted sm:col-span-8">
                      {career.summary}
                    </p>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 sm:mt-0 ${
                      isOpen ? "rotate-45 text-accent" : "text-slate-400"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-14 sm:pl-[calc(33.333%+1.5rem)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="mr-1 text-xs font-semibold text-ink">
                            Fokus Kompetensi:
                          </span>
                          {career.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}