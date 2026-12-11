"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Check } from "lucide-react";

interface CriterionItem {
  id: string;
  code: string;
  name: string;
  weight: number;
  attributeType: "Benefit";
  description: string;
  indicators: string[];
  rubric: Record<number, string>;
  isPrimary?: boolean;
}

const CRITERIA_DATA: CriterionItem[] = [
  {
    id: "minat",
    code: "C1 • KRITERIA UTAMA",
    name: "Minat",
    weight: 45,
    attributeType: "Benefit",
    description:
      "Mengukur kecenderungan dan ketertarikan intrinsik terhadap aktivitas harian pada suatu spesialisasi pengembangan perangkat lunak.",
    indicators: [
      "Preferensi jenis pekerjaan (visual, logika, atau pengujian)",
      "Antusiasme mendalami ekosistem & tools terkait",
      "Kenyamanan menghadapi tantangan spesifik peran",
    ],
    rubric: {
      1: "Sangat tidak tertarik dengan aktivitas pada bidang ini",
      2: "Kurang tertarik, hanya mengerjakan jika terpaksa",
      3: "Netral, cukup terbuka untuk mempelajari dasarnya",
      4: "Tertarik dan sering mengeksplorasi topik terkait secara mandiri",
      5: "Sangat antusias dan menjadikan bidang ini prioritas utama",
    },
    isPrimary: true,
  },
  {
    id: "potensi",
    code: "C2 • KAPABILITAS",
    name: "Potensi",
    weight: 30,
    attributeType: "Benefit",
    description:
      "Merefleksikan kesiapan fondasi teknis, pola pikir analitis, dan kecepatan adaptasi terhadap teknologi inti peran.",
    indicators: [
      "Pemahaman konsep dasar pemrograman & sistem",
      "Kemampuan analisis & pemecahan masalah teknis",
      "Pengalaman proyek atau praktik relevan",
    ],
    rubric: {
      1: "Belum memiliki pemahaman dasar pada domain terkait",
      2: "Memahami konsep teori dasar namun belum pernah praktik",
      3: "Mampu menyelesaikan studi kasus sederhana dengan panduan",
      4: "Terbiasa membangun fitur atau modul secara mandiri",
      5: "Menguasai praktik terbaik dan mampu merancang solusi kompleks",
    },
  },
  {
    id: "soft-skill",
    code: "C3 • KOLABORASI",
    name: "Soft Skill",
    weight: 25,
    attributeType: "Benefit",
    description:
      "Mengevaluasi efektivitas komunikasi lintas tim, ketelitian kerja, serta manajemen waktu dalam siklus pengembangan.",
    indicators: [
      "Komunikasi teknis dengan anggota tim & non-teknis",
      "Ketelitian dan konsistensi dalam menjaga kualitas",
      "Adaptabilitas terhadap perubahan kebutuhan sistem",
    ],
    rubric: {
      1: "Kesulitan berkoordinasi dan menyampaikan progres kerja",
      2: "Komunikasi masih pasif dan membutuhkan arahan intensif",
      3: "Mampu bekerja sama dengan baik dalam alur tim standar",
      4: "Proaktif berdiskusi, teliti, dan responsif terhadap masukan",
      5: "Mampu menjembatani tim dan menjaga ritme kolaborasi",
    },
  },
];

export default function CriteriaSection() {
  const [selectedCriterion, setSelectedCriterion] = useState<string>("minat");
  const [selectedScore, setSelectedScore] = useState<number>(4);

  const activeCriterion =
    CRITERIA_DATA.find((c) => c.id === selectedCriterion) || CRITERIA_DATA[0];

  return (
    <section
      id="kriteria"
      className="border-t border-line bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-12">
        {/* Header & Bar Proporsi Bobot */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
              PARAMETER & PEMBOBOTAN
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              Kriteria Penilaian
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Setiap kandidat spesialisasi dievaluasi berdasarkan tiga dimensi
              utama dengan total bobot terstandarisasi sebesar{" "}
              <strong className="font-semibold text-ink">100% (W = 1.0)</strong>
              .
            </p>
          </div>

          {/* Visualisasi Segmented Bar Bobot */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-line bg-canvas p-5">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">
                  Distribusi Bobot Keputusan
                </span>
                <span className="font-mono text-muted">Total: 100%</span>
              </div>

              {/* Stacked Bar Monokrom + Aksen */}
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 p-0.5">
                <div
                  style={{ width: "45%" }}
                  className="h-full rounded-l-full bg-accent"
                  title="Minat: 45%"
                />
                <div
                  style={{ width: "30%" }}
                  className="mx-0.5 h-full bg-slate-700"
                  title="Potensi: 30%"
                />
                <div
                  style={{ width: "25%" }}
                  className="h-full rounded-r-full bg-slate-400"
                  title="Soft Skill: 25%"
                />
              </div>

              {/* Legend */}
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-xs bg-accent" />
                  <span className="font-medium text-ink">Minat (45%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-700" />
                  <span className="font-medium text-muted">Potensi (30%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-400" />
                  <span className="font-medium text-muted">
                    Soft Skill (25%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid 3 Kartu Tidak Simetris */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {CRITERIA_DATA.map((item) => {
            const isSelected = selectedCriterion === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setSelectedCriterion(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCriterion(item.id);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border p-7 transition-all ${
                  item.isPrimary ? "lg:col-span-6" : "lg:col-span-3"
                } ${
                  isSelected
                    ? "border-accent bg-accent-soft/35 shadow-sm"
                    : "border-line bg-canvas/50 hover:border-slate-300 hover:bg-canvas"
                }`}
              >
                <div>
                  {/* Baris Atas: Kode & Bobot */}
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span
                      className={`font-mono text-xs font-semibold tracking-wider uppercase ${
                        isSelected ? "text-accent" : "text-muted"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`rounded-md px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${
                        isSelected
                          ? "bg-accent text-white"
                          : "border border-slate-200 bg-surface text-ink"
                      }`}
                    >
                      {item.weight}%
                    </span>
                  </div>

                  {/* Judul & Deskripsi */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <h3 className="font-heading text-2xl font-bold text-ink">
                      {item.name}
                    </h3>
                    <span className="rounded border border-slate-200 bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-muted uppercase">
                      {item.attributeType}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  {/* Sub-Indikator Penilaian */}
                  <div className="mt-5 space-y-2 border-t border-line/80 pt-4">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-ink uppercase">
                      Indikator yang Diukur:
                    </p>
                    <ul className="space-y-1.5">
                      {item.indicators.map((indicator) => (
                        <li
                          key={indicator}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                        >
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isSelected ? "text-accent" : "text-slate-400"
                            }`}
                          />
                          <span>{indicator}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Kartu */}
                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-mono text-[11px] font-medium text-muted">
                    {isSelected
                      ? "● Sedang ditampilkan di inspektur rubrik"
                      : "Klik kartu untuk melihat rubrik skala 1–5"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Panel Interaktif Inspektur Rubrik Skala Likert 1-5 */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-canvas p-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              <span className="text-xs font-bold text-ink">
                Inspektur Rubrik Skala Penilaian —{" "}
                <span className="text-accent">{activeCriterion.name}</span>
              </span>
            </div>

            {/* Pemilih Angka Skala 1 - 5 */}
            <div className="flex items-center gap-1.5">
              <span className="mr-2 font-mono text-[11px] text-muted">
                Pilih Skor:
              </span>
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => setSelectedScore(score)}
                  className={`flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-bold transition-colors ${
                    selectedScore === score
                      ? "bg-accent text-white"
                      : "border border-slate-200 bg-surface text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>

          {/* Keterangan Rubrik Dinamis */}
          <div className="pt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCriterion.id}-${selectedScore}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
              >
                <p className="text-sm text-ink">
                  <span className="mr-2 rounded bg-surface px-2 py-0.5 font-mono text-xs font-bold text-accent border border-slate-200">
                    Skor {selectedScore} / 5
                  </span>
                  {activeCriterion.rubric[selectedScore]}
                </p>
                <span className="font-mono text-xs text-muted">
                  Nilai Ternormalisasi (rᵢⱼ):{" "}
                  <strong className="text-ink">
                    {(selectedScore / 5).toFixed(2)}
                  </strong>
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}