"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Server,
  Layers,
  ShieldCheck,
  GitBranch,
  RotateCcw,
  Award,
} from "lucide-react";

interface CareerMatrix {
  id: string;
  role: string;
  tag: string;
  icon: React.ReactNode;
  scores: {
    minat: number;
    potensi: number;
    softSkill: number;
  };
}

const CAREERS: CareerMatrix[] = [
  {
    id: "frontend",
    role: "Frontend Developer",
    tag: "Antarmuka & Visual",
    icon: <Code2 className="h-4 w-4" />,
    scores: { minat: 5, potensi: 3, softSkill: 3 },
  },
  {
    id: "backend",
    role: "Backend Developer",
    tag: "API & Basis Data",
    icon: <Server className="h-4 w-4" />,
    scores: { minat: 2, potensi: 5, softSkill: 2 },
  },
  {
    id: "fullstack",
    role: "Full Stack Developer",
    tag: "Pengembangan Menyeluruh",
    icon: <Layers className="h-4 w-4" />,
    scores: { minat: 4, potensi: 4, softSkill: 3 },
  },
  {
    id: "qa",
    role: "Quality Assurance",
    tag: "Pengujian & Kualitas",
    icon: <ShieldCheck className="h-4 w-4" />,
    scores: { minat: 2, potensi: 3, softSkill: 5 },
  },
  {
    id: "system-analyst",
    role: "System Analyst",
    tag: "Pemodelan & Spesifikasi",
    icon: <GitBranch className="h-4 w-4" />,
    scores: { minat: 3, potensi: 4, softSkill: 5 },
  },
];

export default function Hero() {
  const [userInput, setUserInput] = useState({
    minat: 80,
    potensi: 50,
    softSkill: 45,
  });

  const handleReset = () => {
    setUserInput({ minat: 80, potensi: 50, softSkill: 45 });
  };

  const rankedCareers = useMemo(() => {
    const totalInput =
      userInput.minat + userInput.potensi + userInput.softSkill || 1;
    const wMinat = userInput.minat / totalInput;
    const wPotensi = userInput.potensi / totalInput;
    const wSoft = userInput.softSkill / totalInput;

    const maxMinat = Math.max(...CAREERS.map((c) => c.scores.minat));
    const maxPotensi = Math.max(...CAREERS.map((c) => c.scores.potensi));
    const maxSoft = Math.max(...CAREERS.map((c) => c.scores.softSkill));

    return CAREERS.map((career) => {
      const rMinat = career.scores.minat / maxMinat;
      const rPotensi = career.scores.potensi / maxPotensi;
      const rSoft = career.scores.softSkill / maxSoft;

      const vi = rMinat * wMinat + rPotensi * wPotensi + rSoft * wSoft;
      return { ...career, vi };
    }).sort((a, b) => b.vi - a.vi);
  }, [userInput]);

  return (
    <section
      id="beranda"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-10 sm:py-14 lg:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Kolom Kiri */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <h1 className="font-heading text-3xl leading-[1.15] font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Tentukan Spesialisasi{" "}
            <span className="text-accent">Karier IT</span> Secara Terukur.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base">
            Evaluasi keselarasan antara minat, potensi teknis, dan{" "}
            <span className="font-medium text-ink">soft skill</span> melalui
            pemodelan matriks keputusan berbasis{" "}
            <strong className="font-semibold text-ink">
              Simple Additive Weighting (SAW)
            </strong>
            . Uji perubahan bobot secara langsung pada panel simulasi.
          </p>

          {/* Tombol Aksi Full-Width di Mobile */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/mulai"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-hover active:translate-y-[1px] sm:w-auto"
            >
              <span>Mulai Penilaian</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="#jalur-karier"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-slate-50 active:translate-y-[1px] sm:w-auto"
            >
              Lihat 5 Jalur Karier
            </a>
          </div>

          {/* Baris Metrik */}
          <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 pt-5 sm:mt-10 sm:pt-6">
            <div className="pr-3 sm:pr-4">
              <p className="font-heading text-xl font-bold text-ink sm:text-2xl">
                5
              </p>
              <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                Spesialisasi Peran
              </p>
            </div>
            <div className="px-3 sm:px-4">
              <p className="font-heading text-xl font-bold text-ink sm:text-2xl">
                3
              </p>
              <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                Kriteria Penilaian
              </p>
            </div>
            <div className="pl-3 sm:pl-4">
              <p className="font-heading text-xl font-bold text-accent sm:text-2xl">
                SAW
              </p>
              <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                Normalisasi Bobot
              </p>
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan: Kartu Simulasi Interaktif */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-slate-200/90 bg-surface p-4 shadow-lg shadow-slate-900/5 sm:p-7">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-wider text-accent uppercase sm:text-[11px]">
                  SIMULASI INTERAKTIF
                </span>
                <h2 className="mt-0.5 font-heading text-lg font-bold text-ink sm:text-xl">
                  Peringkat Preferensi (Vᵢ)
                </h2>
              </div>

              <button
                type="button"
                onClick={handleReset}
                title="Kembalikan bobot awal"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-canvas px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-slate-400 hover:text-ink sm:px-3"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Daftar Peringkat */}
            <div className="mt-4 space-y-2 sm:mt-5">
              <AnimatePresence>
                {rankedCareers.map((item, index) => {
                  const isFirst = index === 0;
                  const widthPercent = `${Math.round(item.vi * 100)}%`;

                  return (
                    <motion.div
                      layout
                      key={item.id}
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 32,
                      }}
                      className={`rounded-xl border p-2.5 transition-colors sm:p-3 ${
                        isFirst
                          ? "border-accent/40 bg-accent-soft/70"
                          : "border-line bg-canvas/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold sm:text-xs ${
                              isFirst
                                ? "bg-accent text-white"
                                : "border border-slate-200 bg-white text-muted"
                            }`}
                          >
                            0{index + 1}
                          </span>

                          <span
                            className={`shrink-0 ${
                              isFirst ? "text-accent" : "text-muted"
                            }`}
                          >
                            {item.icon}
                          </span>

                          <span
                            className={`truncate text-xs font-bold sm:text-sm ${
                              isFirst ? "text-ink" : "text-slate-700"
                            }`}
                          >
                            {item.role}
                          </span>

                          <span className="hidden rounded-md border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] font-medium text-muted xl:inline-block">
                            {item.tag}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                          {isFirst && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent sm:text-[11px]">
                              <Award className="h-3 w-3" />
                              <span className="hidden sm:inline">Terbaik</span>
                            </span>
                          )}
                          <span
                            className={`font-mono text-xs font-bold tabular-nums sm:text-sm ${
                              isFirst ? "text-accent" : "text-muted"
                            }`}
                          >
                            {item.vi.toFixed(3)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                        <motion.div
                          className={`h-full rounded-full ${
                            isFirst ? "bg-accent" : "bg-slate-600"
                          }`}
                          animate={{ width: widthPercent }}
                          transition={{
                            type: "spring",
                            stiffness: 320,
                            damping: 30,
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Kontrol Slider */}
            <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5 sm:mt-5 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-1">
                <p className="text-xs font-semibold text-ink">
                  Geser Prioritas Kriteria:
                </p>
                <span className="font-mono text-[10px] text-muted sm:text-[11px]">
                  Normalisasi Otomatis (∑W = 1)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">Minat</span>
                    <span className="font-mono text-accent">
                      {userInput.minat}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={userInput.minat}
                    onChange={(e) =>
                      setUserInput({
                        ...userInput,
                        minat: Number(e.target.value),
                      })
                    }
                    className="h-2 w-full cursor-pointer accent-accent sm:h-1.5"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">Potensi</span>
                    <span className="font-mono text-accent">
                      {userInput.potensi}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={userInput.potensi}
                    onChange={(e) =>
                      setUserInput({
                        ...userInput,
                        potensi: Number(e.target.value),
                      })
                    }
                    className="h-2 w-full cursor-pointer accent-accent sm:h-1.5"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">Soft Skill</span>
                    <span className="font-mono text-accent">
                      {userInput.softSkill}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={userInput.softSkill}
                    onChange={(e) =>
                      setUserInput({
                        ...userInput,
                        softSkill: Number(e.target.value),
                      })
                    }
                    className="h-2 w-full cursor-pointer accent-accent sm:h-1.5"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}