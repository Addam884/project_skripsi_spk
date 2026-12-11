"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface PipelineStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  artifactLabel: string;
  artifactCode: string;
  artifactNote: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    number: "01",
    phase: "INPUT DATA",
    title: "Isi Penilaian Diri",
    description:
      "Lengkapi kuesioner terstruktur mengenai preferensi kerja, ketertarikan teknis, dan gaya kolaborasi Anda.",
    artifactLabel: "Contoh Payload Kuesioner",
    artifactCode: "Minat UI/Visual: 5/5  •  Logika API: 3/5  •  Testing: 3/5",
    artifactNote: "Skala penilaian kuantitatif 1–5 pada setiap indikator pertanyaan.",
  },
  {
    number: "02",
    phase: "PEMETAAN",
    title: "Penilaian Kriteria",
    description:
      "Sistem mengonversi jawaban Anda menjadi matriks keputusan (X) berdasarkan tiga kriteria utama.",
    artifactLabel: "Matriks Keputusan Awal (Xᵢⱼ)",
    artifactCode: "C1 (Minat) = 5.0  |  C2 (Potensi) = 3.0  |  C3 (Soft Skill) = 3.0",
    artifactNote: "Seluruh kriteria dikategorikan sebagai atribut keuntungan (Benefit).",
  },
  {
    number: "03",
    phase: "KOMPUTASI",
    title: "Normalisasi & Bobot SAW",
    description:
      "Setiap nilai matriks dibagi dengan nilai maksimum kriteria lalu dikalikan bobot prioritas (W).",
    artifactLabel: "Kalkulasi Terbobot (wⱼ · rᵢⱼ)",
    artifactCode: "V₁ = (0.45 × 1.00) + (0.30 × 0.60) + (0.25 × 0.60) = 0.780",
    artifactNote: "Menjamin skala perbandingan yang setara antar seluruh kriteria.",
  },
  {
    number: "04",
    phase: "KEPUTUSAN",
    title: "Hasil Rekomendasi Karier",
    description:
      "Alternatif diurutkan dari nilai preferensi (Vᵢ) tertinggi untuk menentukan spesialisasi paling optimal.",
    artifactLabel: "Output Perankingan Akhir",
    artifactCode: "#01 Frontend Developer (V₁ = 0.780)  →  Rekomendasi Utama",
    artifactNote: "Dilengkapi rincian profil kompetensi dan fokus teknologi terkait.",
  },
];

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentStep = PIPELINE_STEPS[activeIndex];

  return (
    <section
      id="alur-kerja"
      className="border-t border-line bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
              ALUR METODOLOGI
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              Cara Kerja Sistem
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Klik setiap tahapan di bawah untuk melihat bagaimana data masukan
            Anda diproses menjadi keputusan akhir.
          </p>
        </div>

        {/* Grid 4 Langkah dengan Konektor Pipeline */}
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((step, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative flex flex-col justify-between rounded-xl border p-6 text-left transition-all ${
                  isActive
                    ? "border-accent bg-surface shadow-md shadow-slate-900/5"
                    : "border-line bg-surface/60 hover:border-slate-300 hover:bg-surface"
                }`}
              >
                <div>
                  {/* Baris Atas: Nomor & Tag Fase */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-accent text-white"
                          : "border border-slate-200 bg-canvas text-muted group-hover:border-slate-400 group-hover:text-ink"
                      }`}
                    >
                      {step.number}
                    </span>

                    <span
                      className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {step.phase}
                    </span>
                  </div>

                  {/* Judul & Deskripsi */}
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>

                {/* Indikator Aktif di Bawah Kartu */}
                <div className="mt-6 flex items-center gap-1.5 pt-2 font-mono text-xs font-semibold">
                  {isActive ? (
                    <span className="inline-flex items-center gap-1.5 text-accent">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Tahap Dipilih
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-muted transition-colors group-hover:text-ink">
                      Lihat Proses
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Panel Inspeksi Data Tahap Terpilih */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-surface p-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.number}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-accent">
                    TAHAP {currentStep.number}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs font-semibold text-ink">
                    {currentStep.artifactLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {currentStep.artifactNote}
                </p>
              </div>

              {/* Kotak Kode / Output Matematis */}
              <div className="rounded-lg border border-line bg-canvas px-4 py-3 font-mono text-xs font-semibold text-ink sm:text-sm">
                {currentStep.artifactCode}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}