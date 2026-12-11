"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Server,
  Layers,
  ShieldCheck,
  GitBranch,
  ChevronRight,
  CheckCircle2,
  Wrench,
} from "lucide-react";

interface CareerDetail {
  id: string;
  code: string;
  title: string;
  tagline: string;
  summary: string;
  icon: React.ReactNode;
  focusAreas: string[];
  dailyTasks: string[];
  tools: string[];
  // Profil kecenderungan bobot/kebutuhan kriteria (skala 1-5)
  affinity: {
    minat: number;
    potensi: number;
    softSkill: number;
  };
}

const CAREER_DETAILS: CareerDetail[] = [
  {
    id: "frontend",
    code: "01",
    title: "Frontend Developer",
    tagline: "Arsitektur Antarmuka & Pengalaman Pengguna",
    summary:
      "Merancang dan membangun antarmuka web maupun mobile yang interaktif, responsif, serta presisi secara visual berdasarkan desain sistem.",
    icon: <Code2 className="h-5 w-5" />,
    focusAreas: [
      "UI/UX Implementation",
      "State Management",
      "Web Performance & Accessibility",
    ],
    dailyTasks: [
      "Menerjemahkan wireframe desain menjadi komponen kode modular",
      "Mengintegrasikan REST/GraphQL API dengan antarmuka pengguna",
      "Memastikan tampilan responsif dan konsisten di berbagai perangkat",
    ],
    tools: ["React / Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    affinity: { minat: 5, potensi: 3, softSkill: 3 },
  },
  {
    id: "backend",
    code: "02",
    title: "Backend Developer",
    tagline: "Logika Bisnis, API & Arsitektur Basis Data",
    summary:
      "Mengelola infrastruktur sisi server, perancangan skema basis data, keamanan autentikasi, serta efisiensi pemrosesan data berskala besar.",
    icon: <Server className="h-5 w-5" />,
    focusAreas: [
      "REST & GraphQL API",
      "Relational & NoSQL Database",
      "Authentication & System Security",
    ],
    dailyTasks: [
      "Merancang struktur tabel basis data dan optimasi kueri",
      "Membangun endpoint API yang aman dan terdokumentasi",
      "Mengelola otorisasi pengguna dan integrasi layanan eksternal",
    ],
    tools: ["Node.js / Laravel", "PostgreSQL", "Docker", "Postman"],
    affinity: { minat: 2, potensi: 5, softSkill: 3 },
  },
  {
    id: "fullstack",
    code: "03",
    title: "Full Stack Developer",
    tagline: "Pengembangan Sistem End-to-End",
    summary:
      "Menguasai alur pengembangan aplikasi secara menyeluruh mulai dari interaksi antarmuka pengguna hingga pengelolaan server dan deployment.",
    icon: <Layers className="h-5 w-5" />,
    focusAreas: [
      "End-to-End Architecture",
      "Frontend–Backend Integration",
      "Deployment & CI/CD",
    ],
    dailyTasks: [
      "Membangun fitur utuh dari skema database hingga tampilan antarmuka",
      "Menjaga sinkronisasi tipe data antara server dan klien",
      "Mengatur alur build, container, dan rilis aplikasi ke server",
    ],
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Docker / Git"],
    affinity: { minat: 4, potensi: 4, softSkill: 4 },
  },
  {
    id: "qa",
    code: "04",
    title: "Quality Assurance",
    tagline: "Validasi Kualitas & Keandalan Perangkat Lunak",
    summary:
      "Memastikan setiap fitur berjalan sesuai spesifikasi melalui pengujian sistematis, skrip otomasi tes, dan pelacakan celah sebelum rilis.",
    icon: <ShieldCheck className="h-5 w-5" />,
    focusAreas: [
      "Manual & Automated Testing",
      "Test Plan & Scenario Design",
      "Bug Reporting & Regression",
    ],
    dailyTasks: [
      "Menyusun skenario pengujian berdasarkan kebutuhan fungsional",
      "Menjalankan pengujian end-to-end dan mendokumentasikan bug",
      "Memverifikasi perbaikan sebelum aplikasi masuk tahap produksi",
    ],
    tools: ["Playwright / Cypress", "Jest", "Postman", "Jira"],
    affinity: { minat: 3, potensi: 3, softSkill: 5 },
  },
  {
    id: "system-analyst",
    code: "05",
    title: "System Analyst",
    tagline: "Pemodelan Sistem & Jembatan Kebutuhan Bisnis",
    summary:
      "Menerjemahkan kebutuhan pengguna dan alur proses bisnis menjadi spesifikasi teknis yang terstruktur bagi tim pengembang.",
    icon: <GitBranch className="h-5 w-5" />,
    focusAreas: [
      "Requirement Gathering",
      "UML & Flow Modeling",
      "Technical Specification",
    ],
    dailyTasks: [
      "Menganalisis alur kerja pengguna dan mengidentifikasi masalah sistem",
      "Membuat diagram alir (ERD, Use Case, Sequence) sebagai acuan tim",
      "Menjembatani komunikasi antara pemangku kepentingan dan developer",
    ],
    tools: ["Draw.io / Lucidchart", "Notion", "Figma", "SQL Dasar"],
    affinity: { minat: 3, potensi: 3, softSkill: 5 },
  },
];

export default function CareerIndex() {
  const [selectedId, setSelectedId] = useState<string>("frontend");

  const activeCareer =
    CAREER_DETAILS.find((item) => item.id === selectedId) || CAREER_DETAILS[0];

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
              alternatif evaluasi dalam sistem. Pilih salah satu peran untuk
              meninjau fokus kerja dan profil kecenderungannya.
            </p>
          </div>
        </div>

        {/* Split View: Daftar Kiri (5 kolom) & Panel Detail Kanan (7 kolom) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Navigasi Daftar Peran */}
          <div className="space-y-2.5 lg:col-span-5">
            {CAREER_DETAILS.map((career) => {
              const isSelected = career.id === selectedId;

              return (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => setSelectedId(career.id)}
                  className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-accent bg-surface shadow-sm"
                      : "border-line bg-surface/60 hover:border-slate-300 hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-accent text-white"
                          : "border border-slate-200 bg-canvas text-muted group-hover:border-slate-400 group-hover:text-ink"
                      }`}
                    >
                      {career.code}
                    </span>

                    <div>
                      <h3
                        className={`font-heading text-base font-bold transition-colors ${
                          isSelected ? "text-ink" : "text-slate-700"
                        }`}
                      >
                        {career.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {career.tagline}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-accent"
                        : "text-slate-400 group-hover:text-ink"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Kolom Kanan: Kartu Profil Spesialisasi Dinamis */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-surface p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCareer.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Header Kartu Detail */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                        {activeCareer.icon}
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                          ALTERNATIF {activeCareer.code}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-ink">
                          {activeCareer.title}
                        </h3>
                      </div>
                    </div>

                    {/* Tag Fokus Utama */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeCareer.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-slate-200 bg-canvas px-2.5 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Deskripsi Peran */}
                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                    {activeCareer.summary}
                  </p>

                  {/* Grid 2 Kolom: Aktivitas Utama & Profil Afinitas Kriteria */}
                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-12">
                    {/* Aktivitas Harian (7 kolom) */}
                    <div className="sm:col-span-7">
                      <p className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                        Cakupan Tanggung Jawab:
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {activeCareer.dailyTasks.map((task) => (
                          <li
                            key={task}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Profil Kecenderungan Kriteria (5 kolom) */}
                    <div className="rounded-xl border border-line bg-canvas p-4 sm:col-span-5">
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-ink uppercase">
                        Profil Afinitas Kriteria
                      </p>

                      <div className="mt-3.5 space-y-3">
                        {[
                          { label: "Minat", val: activeCareer.affinity.minat },
                          {
                            label: "Potensi",
                            val: activeCareer.affinity.potensi,
                          },
                          {
                            label: "Soft Skill",
                            val: activeCareer.affinity.softSkill,
                          },
                        ].map((row) => (
                          <div key={row.label}>
                            <div className="mb-1 flex justify-between text-xs">
                              <span className="font-medium text-muted">
                                {row.label}
                              </span>
                              <span className="font-mono font-bold text-ink">
                                {row.val}/5
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                              <div
                                className="h-full rounded-full bg-accent transition-all duration-300"
                                style={{ width: `${(row.val / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Tools / Ekosistem */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                      <Wrench className="h-3.5 w-3.5 text-accent" />
                      <span>Ekosistem & Tools Umum:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCareer.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-slate-200 bg-canvas px-2.5 py-0.5 font-mono text-xs font-medium text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}